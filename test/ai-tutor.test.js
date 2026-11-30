const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "aiTutor.js"), "utf8");
const appSource = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const markdownSource = fs.readFileSync(path.join(__dirname, "..", "markdown.js"), "utf8");
const markdown = (() => {
  const sandbox = { window: {} };
  vm.runInNewContext(markdownSource, sandbox, { filename: "markdown.js" });
  return sandbox.window.ASAS_MARKDOWN;
})();
const DEFAULT_CONTEXT = {
  subjectId: "matematika",
  subjectName: "Matematika",
  topic: "persamaan linear"
};

function loadApi(options = {}) {
  const sandbox = {
    console,
    setTimeout: options.setTimeout || setTimeout,
    clearTimeout: options.clearTimeout || clearTimeout,
    AbortController,
    matchMedia: options.matchMedia,
    window: {
      location: options.location || { protocol: "http:", hostname: "127.0.0.1" },
      AI_TUTOR_ENDPOINT: options.override,
      ASAS_MARKDOWN: markdown,
      matchMedia: options.matchMedia
    }
  };
  vm.runInNewContext(source, sandbox, { filename: "aiTutor.js" });
  return sandbox.window.AI_TUTOR;
}

function fakeElement() {
  const classes = new Set();
  const listeners = {};
  return {
    textContent: "",
    value: "",
    disabled: false,
    rows: 1,
    style: {},
    children: [],
    innerHTMLWrites: [],
    scrollTop: 0,
    scrollHeight: 200,
    classList: {
      add: (...names) => names.forEach((name) => classes.add(name)),
      remove: (...names) => names.forEach((name) => classes.delete(name)),
      contains: (name) => classes.has(name),
      toggle: (name, force) => {
        const enabled = force === undefined ? !classes.has(name) : !!force;
        if (enabled) classes.add(name);
        else classes.delete(name);
        return enabled;
      }
    },
    addEventListener(type, handler) {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(handler);
    },
    removeEventListener(type, handler) {
      if (!listeners[type]) return;
      listeners[type] = listeners[type].filter((item) => item !== handler);
    },
    emit(type) {
      (listeners[type] || []).forEach((handler) => handler({ type }));
    },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    removeChild(child) {
      const index = this.children.indexOf(child);
      if (index >= 0) this.children.splice(index, 1);
      return child;
    },
    replaceChildren(...nodes) {
      this.children.length = 0;
      nodes.forEach((node) => this.appendChild(node));
    },
    set innerHTML(value) {
      this.innerHTMLWrites.push(value);
      if (value === "") this.children.length = 0;
    },
    get innerHTML() {
      return this.innerHTMLWrites[this.innerHTMLWrites.length - 1] || "";
    }
  };
}

function createElements() {
  const elements = {
    form: fakeElement(),
    input: fakeElement(),
    sendBtn: fakeElement(),
    sendLabel: fakeElement(),
    log: fakeElement(),
    empty: fakeElement(),
    status: fakeElement(),
    statusBox: fakeElement(),
    context: fakeElement(),
    resetBtn: fakeElement()
  };
  elements.statusBox.classList.add("hidden");
  elements.log.appendChild(elements.empty);
  return elements;
}

function jsonResponse(status, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body
  };
}

function bubbles(elements) {
  return elements.log.children.filter((child) => child !== elements.empty);
}

function assistantBubbles(elements) {
  return bubbles(elements).filter((bubble) => String(bubble.className).includes("is-assistant"));
}

function lastHtml(element) {
  return element.innerHTMLWrites[element.innerHTMLWrites.length - 1] || "";
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitFor(predicate, timeoutMs = 2000) {
  const started = Date.now();
  while (!predicate()) {
    if (Date.now() - started > timeoutMs) throw new Error("waitFor timeout");
    await wait(5);
  }
}

function setup(options = {}) {
  const api = loadApi(options.api);
  const elements = createElements();
  const controller = api.createController({
    elements,
    endpoint: options.endpoint === undefined ? api.PROXY_LOCAL_ENDPOINT : options.endpoint,
    getContext: () => options.context || DEFAULT_CONTEXT,
    fetchImpl: options.fetchImpl || (async () => jsonResponse(200, { ok: true, data: { answer: "ok" } })),
    timeoutMs: options.timeoutMs,
    streamDelayMs: options.streamDelayMs,
    reducedMotion: options.reducedMotion === undefined ? true : options.reducedMotion,
    createElement: fakeElement
  });
  return { api, elements, controller };
}

test("endpoint otomatis hanya aktif di lokal dan dapat di-override", () => {
  const api = loadApi();
  assert.equal(api.resolveEndpoint({ location: { protocol: "http:", hostname: "127.0.0.1" } }), api.PROXY_LOCAL_ENDPOINT);
  assert.equal(api.resolveEndpoint({ location: { protocol: "http:", hostname: "localhost" } }), api.PROXY_LOCAL_ENDPOINT);
  assert.equal(api.resolveEndpoint({ location: { protocol: "https:", hostname: "amimir10.github.io" } }), null);
  assert.equal(api.resolveEndpoint({ location: { protocol: "https:", hostname: "amimir10.github.io" }, override: "https://api.example.test/v1/ai/tutor" }), "https://api.example.test/v1/ai/tutor");
  assert.equal(api.resolveEndpoint({ location: { protocol: "http:", hostname: "127.0.0.1" }, useDirectLocal: true }), api.DIRECT_LOCAL_ENDPOINT);
});

test("payload memakai subjectId dan topic serta membatasi riwayat 10 pesan", () => {
  const api = loadApi();
  const history = Array.from({ length: 12 }, (_, i) => ({
    role: i % 2 === 0 ? "user" : "assistant",
    content: `pesan-${i}`
  }));
  const payload = api.buildRequest({
    subjectId: " matematika ",
    topic: "",
    message: "  Apa itu persamaan linear?  ",
    history
  });
  assert.equal(payload.subjectId, "matematika");
  assert.equal(payload.subject, "matematika");
  assert.equal(payload.topic, "Umum");
  assert.equal(payload.message, "Apa itu persamaan linear?");
  assert.equal(payload.history.length, 10);
  assert.equal(payload.history[0].content, "pesan-2");
  assert.equal(payload.history[9].content, "pesan-11");
  assert.ok(payload.history.every((item) => item.role === "user" || item.role === "assistant"));
  assert.ok(!("system" in payload));
});

test("pengiriman sukses menampilkan jawaban Markdown yang sudah diformat", async () => {
  const answer = "**Jawaban**\n- langkah satu\n- langkah dua";
  let call = null;
  const fetchImpl = async (url, options) => {
    call = { url, options };
    return jsonResponse(200, { ok: true, data: { answer } });
  };
  const { elements, controller } = setup({ fetchImpl });
  await controller.submit("Jelaskan caranya");
  assert.ok(call);
  assert.equal(call.url, "/v1/ai/tutor");
  assert.equal(call.options.method, "POST");
  assert.deepEqual(Object.keys(call.options.headers), ["Content-Type"]);
  assert.equal(call.options.headers["Content-Type"], "application/json");
  const body = JSON.parse(call.options.body);
  assert.equal(body.subjectId, "matematika");
  assert.equal(body.subject, "Matematika");
  assert.equal(body.topic, "persamaan linear");
  assert.equal(body.message, "Jelaskan caranya");
  assert.equal(body.history.length, 0);
  assert.equal(bubbles(elements).length, 2);
  const assistantBubble = bubbles(elements)[1];
  assert.equal(lastHtml(assistantBubble.children[1]), markdown.toHtml(answer));
  assert.match(lastHtml(assistantBubble.children[1]), /<strong class="md-strong">Jawaban<\/strong>/);
  assert.match(lastHtml(assistantBubble.children[1]), /<ul class="md-list">/);
  assert.equal(elements.input.value, "");
  assert.equal(controller.getHistory().length, 2);
});

test("riwayat percakapan dikirim pada permintaan berikutnya", async () => {
  let secondBody = null;
  const fetchImpl = async (url, options) => {
    const payload = JSON.parse(options.body);
    if (secondBody === null && payload.message === "pertanyaan pertama") {
      return jsonResponse(200, { ok: true, data: { answer: "jawaban pertama" } });
    }
    secondBody = payload;
    return jsonResponse(200, { ok: true, data: { answer: "jawaban kedua" } });
  };
  const { controller } = setup({ fetchImpl });
  await controller.submit("pertanyaan pertama");
  await controller.submit("pertanyaan kedua");
  assert.equal(secondBody.history.length, 2);
  assert.deepEqual(secondBody.history, [
    { role: "user", content: "pertanyaan pertama" },
    { role: "assistant", content: "jawaban pertama" }
  ]);
});

test("status memproses aktif selama menunggu jawaban", async () => {
  let resolveFetch = null;
  const fetchImpl = () => new Promise((resolve) => { resolveFetch = resolve; });
  const { elements, controller } = setup({ fetchImpl });
  const pending = controller.submit("Tunggu sebentar");
  assert.equal(controller.isLoading(), true);
  assert.equal(elements.sendBtn.disabled, true);
  assert.equal(elements.input.disabled, true);
  assert.equal(elements.sendLabel.textContent, "Memproses…");
  assert.equal(elements.statusBox.classList.contains("hidden"), false);
  assert.match(elements.status.textContent, /menyiapkan jawaban/);
  resolveFetch(jsonResponse(200, { ok: true, data: { answer: "siap" } }));
  await pending;
  assert.equal(controller.isLoading(), false);
  assert.equal(elements.sendBtn.disabled, false);
  assert.equal(elements.input.disabled, false);
  assert.equal(elements.sendLabel.textContent, "Kirim");
  assert.equal(elements.statusBox.classList.contains("hidden"), true);
});

test("request timeout mengembalikan loading state dan pesan aman", async () => {
  const fetchImpl = () => new Promise(() => {});
  const { elements, controller } = setup({ fetchImpl, timeoutMs: 10 });
  await controller.submit("pertanyaan yang menggantung");
  assert.equal(elements.status.textContent, "AI Tutor terlalu lama merespons. Coba lagi.");
  assert.equal(controller.isLoading(), false);
  assert.equal(elements.sendBtn.disabled, false);
  assert.equal(elements.input.disabled, false);
  assert.equal(elements.sendLabel.textContent, "Kirim");
  assert.equal(bubbles(elements).length, 1);
});

test("tombol kirim berulang tidak mengirim permintaan ganda", async () => {
  let calls = 0;
  let resolveFetch = null;
  const fetchImpl = () => {
    calls += 1;
    return new Promise((resolve) => { resolveFetch = resolve; });
  };
  const { elements, controller } = setup({ fetchImpl });
  const first = controller.submit("pertanyaan pertama");
  await controller.submit("pertanyaan kedua");
  await controller.submit("pertanyaan ketiga");
  assert.equal(calls, 1);
  assert.equal(bubbles(elements).length, 1);
  assert.equal(controller.getHistory().length, 1);
  assert.equal(bubbles(elements)[0].children[1].textContent, "pertanyaan pertama");
  resolveFetch(jsonResponse(200, { ok: true, data: { answer: "jawaban pertama" } }));
  await first;
  assert.equal(calls, 1);
  assert.equal(bubbles(elements).length, 2);
});

test("jawaban kosong dianggap respons tidak valid", async () => {
  const fetchImpl = async () => jsonResponse(200, { ok: true, data: { answer: "   " } });
  const { elements, controller } = setup({ fetchImpl });
  await controller.submit("pertanyaan");
  assert.equal(elements.status.textContent, "Jawaban AI tidak dapat dibaca. Coba lagi.");
  assert.equal(bubbles(elements).length, 1);
  assert.equal(controller.getHistory().length, 1);
});

test("pesan kosong tidak dikirim ke backend", async () => {
  let called = false;
  const fetchImpl = async () => { called = true; };
  const { elements, controller } = setup({ fetchImpl });
  await controller.submit("   ");
  assert.equal(called, false);
  assert.equal(elements.status.textContent, "Tulis pertanyaan terlebih dahulu.");
  assert.equal(bubbles(elements).length, 0);
  assert.equal(controller.getHistory().length, 0);
});

test("input berbahaya tetap teks dan jawaban berbahaya dibersihkan", async () => {
  const malicious = '</div><img src=x onerror="alert(1)"><script>bocor()</script>';
  const fetchImpl = async () => jsonResponse(200, { ok: true, data: { answer: malicious } });
  const { elements, controller } = setup({ fetchImpl });
  await controller.submit(malicious);
  const allBubbles = bubbles(elements);
  assert.equal(allBubbles.length, 2);
  assert.equal(allBubbles[0].children[1].textContent, malicious);
  assert.equal(allBubbles[0].children[1].innerHTMLWrites.length, 0);
  const answerHtml = lastHtml(allBubbles[1].children[1]);
  assert.doesNotMatch(answerHtml, /<img/i);
  assert.doesNotMatch(answerHtml, /<script/i);
  assert.doesNotMatch(answerHtml, /onerror="|onerror='/i);
  assert.doesNotMatch(answerHtml, /<[^>]+\s(?:on\w+|href|src)\s*=/i);
  assert.match(answerHtml, /&lt;img/);
  assert.equal(elements.log.innerHTMLWrites.length, 0);
});

test("error 400, 429, 502, dan 503 menampilkan pesan aman", async () => {
  const cases = [
    [400, "BAD_REQUEST", "Pertanyaan atau konteks tidak valid. Coba tulis ulang pertanyaanmu."],
    [429, "RATE_LIMIT_EXCEEDED", "Terlalu banyak permintaan. Tunggu sebentar sebelum mencoba lagi."],
    [503, "RATE_LIMITER_UNAVAILABLE", "Layanan AI sedang tidak tersedia. Coba lagi nanti."],
    [502, "DEV_PROXY_ERROR", "Backend AI tidak dapat dijangkau. Pastikan server lokal berjalan."]
  ];
  for (const [status, code, expected] of cases) {
    const fetchImpl = async () => jsonResponse(status, { ok: false, error: { code } });
    const { elements, controller } = setup({ fetchImpl });
    await controller.submit("pertanyaan");
    assert.equal(elements.status.textContent, expected);
    assert.equal(elements.statusBox.classList.contains("hidden"), false);
    assert.equal(bubbles(elements).length, 1);
    assert.equal(controller.getHistory().length, 1);
  }
});

test("PROVIDER_RATE_LIMITED dibedakan dari rate limiter Worker dan error 503 lainnya", async () => {
  const cases = [
    [503, "PROVIDER_RATE_LIMITED", "Layanan AI sedang mencapai batas penggunaan. Coba lagi nanti."],
    [503, "PROVIDER_UNAVAILABLE", "Layanan AI sedang tidak tersedia. Coba lagi nanti."],
    [429, "RATE_LIMIT_EXCEEDED", "Terlalu banyak permintaan. Tunggu sebentar sebelum mencoba lagi."]
  ];
  const api = loadApi();
  assert.equal(api.MESSAGES.providerRateLimited, cases[0][2]);
  for (const [status, code, expected] of cases) {
    const fetchImpl = async () => jsonResponse(status, { ok: false, error: { code } });
    const { elements, controller } = setup({ fetchImpl });
    await controller.submit("pertanyaan");
    assert.equal(elements.status.textContent, expected);
    assert.equal(elements.statusBox.classList.contains("hidden"), false);
    assert.ok(!elements.status.textContent.match(/groq|provider|503|internal/i));
  }
});

test("network error dan respons tidak valid tidak mengarang jawaban", async () => {
  const network = setup({ fetchImpl: async () => { throw new TypeError("detail internal"); } });
  await network.controller.submit("pertanyaan");
  assert.equal(network.elements.status.textContent, network.api.MESSAGES.network);
  assert.equal(bubbles(network.elements).length, 1);
  assert.ok(!network.elements.status.textContent.includes("detail internal"));

  const invalid = setup({ fetchImpl: async () => jsonResponse(200, { ok: true, data: {} }) });
  await invalid.controller.submit("pertanyaan");
  assert.equal(invalid.elements.status.textContent, invalid.api.MESSAGES.invalid);
  assert.equal(bubbles(invalid.elements).length, 1);
});

test("ganti mapel setelah reset tidak membawa konteks dan riwayat lama", async () => {
  const api = loadApi();
  let context = { ...DEFAULT_CONTEXT };
  const calls = [];
  const elements = createElements();
  const fetchImpl = async (url, options) => {
    calls.push(JSON.parse(options.body));
    return jsonResponse(200, { ok: true, data: { answer: "jawaban" } });
  };
  const controller = api.createController({
    elements,
    endpoint: api.PROXY_LOCAL_ENDPOINT,
    getContext: () => context,
    fetchImpl,
    createElement: fakeElement
  });
  await controller.submit("pertanyaan matematika");
  context = { subjectId: "fisika", subjectName: "Fisika", topic: "gerak" };
  controller.reset();
  assert.equal(elements.context.textContent, "Fisika · gerak");
  await controller.submit("pertanyaan fisika");
  assert.equal(calls.length, 2);
  assert.equal(calls[0].subjectId, "matematika");
  assert.equal(calls[0].topic, "persamaan linear");
  assert.equal(calls[0].history.length, 0);
  assert.equal(calls[1].subjectId, "fisika");
  assert.equal(calls[1].topic, "gerak");
  assert.equal(calls[1].history.length, 0);
  assert.equal(controller.getHistory().length, 2);
});

test("jawaban lama tidak masuk lagi setelah percakapan di-reset", async () => {
  let resolveFetch = null;
  const fetchImpl = () => new Promise((resolve) => { resolveFetch = resolve; });
  const { elements, controller } = setup({ fetchImpl });
  const pending = controller.submit("pertanyaan lama");
  assert.equal(controller.getHistory().length, 1);
  controller.reset();
  resolveFetch(jsonResponse(200, { ok: true, data: { answer: "jawaban lama" } }));
  await pending;
  assert.equal(controller.getHistory().length, 0);
  assert.equal(bubbles(elements).length, 0);
  assert.equal(elements.log.children[0], elements.empty);
  assert.equal(controller.isLoading(), false);
});

test("tombol percakapan baru menghapus riwayat sesi", async () => {
  const { elements, controller } = setup();
  await controller.submit("pertanyaan");
  assert.equal(controller.getHistory().length, 2);
  controller.reset();
  assert.equal(controller.getHistory().length, 0);
  assert.equal(elements.log.children.length, 1);
  assert.equal(elements.log.children[0], elements.empty);
  assert.equal(elements.empty.classList.contains("hidden"), false);
  assert.equal(elements.input.value, "");
});

test("lingkungan produksi tanpa override tidak memanggil localhost", async () => {
  const api = loadApi({ location: { protocol: "https:", hostname: "amimir10.github.io" } });
  const elements = createElements();
  let called = false;
  const controller = api.createController({
    elements,
    endpoint: api.resolveEndpoint({ location: { protocol: "https:", hostname: "amimir10.github.io" } }),
    getContext: () => DEFAULT_CONTEXT,
    fetchImpl: async () => { called = true; },
    createElement: fakeElement
  });
  assert.equal(controller.getEndpoint(), null);
  assert.equal(elements.sendBtn.disabled, true);
  assert.equal(elements.status.textContent, api.MESSAGES.unavailable);
  await controller.submit("pertanyaan");
  assert.equal(called, false);
  assert.equal(elements.log.children.length, 1);
});

test("jawaban AI muncul bertahap dengan indikator mengetik dan tombol Lewati", async () => {
  const answer = "satu dua tiga empat lima enam";
  const fetchImpl = async () => jsonResponse(200, { ok: true, data: { answer } });
  const { elements, controller } = setup({ fetchImpl, reducedMotion: false, streamDelayMs: 40 });
  await controller.submit("pertanyaan");
  const bubble = assistantBubbles(elements)[0];
  const body = bubble.children[1];
  const skip = bubble.children.find((child) => child.className === "ai-tutor-skip");
  assert.ok(skip);
  assert.ok(bubble.children.some((child) => child.className === "ai-tutor-typing"));
  assert.notEqual(lastHtml(body), markdown.toHtml(answer));
  assert.equal(elements.sendBtn.disabled, false);
  assert.equal(elements.input.disabled, false);
  skip.emit("click");
  assert.equal(lastHtml(body), markdown.toHtml(answer));
  assert.equal(bubble.children.includes(skip), false);
  assert.equal(bubble.children.some((child) => child.className === "ai-tutor-typing"), false);
});

test("animasi selesai sendiri dan membersihkan kontrol sementara", async () => {
  const answer = "satu dua tiga";
  const fetchImpl = async () => jsonResponse(200, { ok: true, data: { answer } });
  const { elements, controller } = setup({ fetchImpl, reducedMotion: false, streamDelayMs: 2 });
  await controller.submit("pertanyaan");
  const bubble = assistantBubbles(elements)[0];
  await waitFor(() => !bubble.children.some((child) => child.className === "ai-tutor-typing" || child.className === "ai-tutor-skip"));
  assert.equal(lastHtml(bubble.children[1]), markdown.toHtml(answer));
  assert.equal(bubble.children.some((child) => child.className === "ai-tutor-typing"), false);
  assert.equal(bubble.children.some((child) => child.className === "ai-tutor-skip"), false);
});

test("animasi selesai walau timer stream tertunda", async () => {
  const answer = "satu dua tiga";
  const delayedSetTimeout = (callback, ms, ...args) => setTimeout(callback, ms + 40, ...args);
  const api = loadApi({ setTimeout: delayedSetTimeout });
  const elements = createElements();
  const controller = api.createController({
    elements,
    endpoint: api.PROXY_LOCAL_ENDPOINT,
    getContext: () => DEFAULT_CONTEXT,
    fetchImpl: async () => jsonResponse(200, { ok: true, data: { answer } }),
    streamDelayMs: 2,
    createElement: fakeElement
  });
  await controller.submit("pertanyaan");
  const bubble = assistantBubbles(elements)[0];
  await waitFor(() => !bubble.children.some((child) => child.className === "ai-tutor-typing" || child.className === "ai-tutor-skip"));
  assert.equal(lastHtml(bubble.children[1]), markdown.toHtml(answer));
});

test("pertanyaan baru membatalkan animasi jawaban lama", async () => {
  const fetchImpl = async (_url, options) => {
    const message = JSON.parse(options.body).message;
    return jsonResponse(200, { ok: true, data: { answer: `${message} alpha omega zeta` } });
  };
  const { elements, controller } = setup({ fetchImpl, reducedMotion: false, streamDelayMs: 40 });
  await controller.submit("pertanyaan pertama");
  const firstBody = assistantBubbles(elements)[0].children[1];
  await controller.submit("pertanyaan kedua");
  const secondBubble = assistantBubbles(elements)[1];
  const secondBody = secondBubble.children[1];
  await waitFor(() => !secondBubble.children.some((child) => child.className === "ai-tutor-typing" || child.className === "ai-tutor-skip"));
  assert.doesNotMatch(lastHtml(firstBody), /omega zeta/);
  assert.equal(lastHtml(secondBody), markdown.toHtml("pertanyaan kedua alpha omega zeta"));
});

test("controller skip langsung menampilkan jawaban lengkap dan mengaktifkan kembali input", async () => {
  const answer = "satu dua tiga";
  const fetchImpl = async () => jsonResponse(200, { ok: true, data: { answer } });
  const { elements, controller } = setup({ fetchImpl, reducedMotion: false, streamDelayMs: 40 });
  await controller.submit("pertanyaan");
  controller.skip();
  const bubble = assistantBubbles(elements)[0];
  assert.equal(lastHtml(bubble.children[1]), markdown.toHtml(answer));
  assert.equal(elements.sendBtn.disabled, false);
  assert.equal(elements.input.disabled, false);
  assert.equal(bubble.children.some((child) => child.className === "ai-tutor-skip"), false);
});

test("pertanyaan baru saat animasi aktif tidak membuat jawaban lama selesai belakangan", async () => {
  const fetchImpl = async (_url, options) => {
    const message = JSON.parse(options.body).message;
    return jsonResponse(200, { ok: true, data: { answer: `${message} alpha omega zeta` } });
  };
  const { elements, controller } = setup({ fetchImpl, reducedMotion: false, streamDelayMs: 40 });
  await controller.submit("pertanyaan pertama");
  const firstBubble = assistantBubbles(elements)[0];
  await controller.submit("pertanyaan kedua");
  const firstBody = firstBubble.children[1];
  await wait(260);
  assert.doesNotMatch(lastHtml(firstBody), /omega zeta/);
  assert.equal(firstBubble.children.some((child) => child.className === "ai-tutor-skip"), false);
  assert.equal(firstBubble.children.some((child) => child.className === "ai-tutor-typing"), false);
});

test("ganti mapel saat animasi aktif membatalkan jawaban lama", async () => {
  const answer = "jawaban lama yang belum selesai";
  const fetchImpl = async () => jsonResponse(200, { ok: true, data: { answer } });
  const { elements, controller } = setup({ fetchImpl, reducedMotion: false, streamDelayMs: 40 });
  await controller.submit("pertanyaan mapel lama");
  const firstBubble = assistantBubbles(elements)[0];
  controller.reset();
  await waitFor(() => bubbles(elements).length === 0 && !firstBubble.children.some((child) => child.className === "ai-tutor-typing" || child.className === "ai-tutor-skip"));
  assert.equal(bubbles(elements).length, 0);
  assert.equal(firstBubble.children.some((child) => child.className === "ai-tutor-skip"), false);
  assert.equal(firstBubble.children.some((child) => child.className === "ai-tutor-typing"), false);
});

test("Markdown tetap utuh selama animasi AI Tutor", async () => {
  const answer = "## Judul\n\n**Tebal** dan *miring*\n\n- satu\n- dua";
  const fetchImpl = async () => jsonResponse(200, { ok: true, data: { answer } });
  const { elements, controller } = setup({ fetchImpl, reducedMotion: false, streamDelayMs: 40 });
  await controller.submit("pertanyaan");
  const body = assistantBubbles(elements)[0].children[1];
  await wait(320);
  const partial = lastHtml(body);
  assert.match(partial, /<h3 class="md-heading">Judul<\/h3>/);
  assert.match(partial, /<strong class="md-strong">Tebal<\/strong>/);
  assert.match(partial, /<em class="md-em">miring<\/em>/);
  assert.match(partial, /(<ul class="md-list">|<p class="md-paragraph">)/);
  controller.skip();
  assert.equal(lastHtml(body), markdown.toHtml(answer));
});

test("format Markdown tidak rusak saat token arrives belum membentuk blok lengkap", async () => {
  const answer = "**tebal** *miring* `kode`";
  const fetchImpl = async () => jsonResponse(200, { ok: true, data: { answer } });
  const { elements, controller } = setup({ fetchImpl, reducedMotion: false, streamDelayMs: 40 });
  await controller.submit("pertanyaan");
  const body = assistantBubbles(elements)[0].children[1];
  await wait(50);
  const partial = lastHtml(body);
  assert.match(partial, /<strong class="md-strong">tebal<\/strong>/);
  assert.match(partial, /<em class="md-em">miring<\/em>/);
  controller.skip();
  assert.equal(lastHtml(body), markdown.toHtml(answer));
});

test("reset membatalkan animasi yang sedang berjalan", async () => {
  const answer = "awal tengah akhir";
  const fetchImpl = async () => jsonResponse(200, { ok: true, data: { answer } });
  const { elements, controller } = setup({ fetchImpl, reducedMotion: false, streamDelayMs: 40 });
  await controller.submit("pertanyaan");
  const body = assistantBubbles(elements)[0].children[1];
  const partial = lastHtml(body);
  controller.reset();
  await waitFor(() => bubbles(elements).length === 0);
  assert.equal(lastHtml(body), partial);
  assert.equal(bubbles(elements).length, 0);
});

test("prefers-reduced-motion menampilkan jawaban penuh tanpa animasi", async () => {
  const api = loadApi({
    matchMedia: (query) => ({ matches: query === "(prefers-reduced-motion: reduce)" })
  });
  const elements = createElements();
  const answer = "## Ringkas\n\n- satu\n- dua";
  const controller = api.createController({
    elements,
    endpoint: api.PROXY_LOCAL_ENDPOINT,
    getContext: () => DEFAULT_CONTEXT,
    fetchImpl: async () => jsonResponse(200, { ok: true, data: { answer } }),
    createElement: fakeElement
  });
  await controller.submit("pertanyaan");
  const bubble = assistantBubbles(elements)[0];
  assert.equal(lastHtml(bubble.children[1]), markdown.toHtml(answer));
  assert.equal(bubble.children.some((child) => child.className === "ai-tutor-typing"), false);
  assert.equal(bubble.children.some((child) => child.className === "ai-tutor-skip"), false);
});

test("frontend tidak memuat kredensial, prompt internal, atau penyimpanan percakapan permanen", () => {
  const tutorSource = fs.readFileSync(path.join(__dirname, "..", "aiTutor.js"), "utf8");
  const appSource = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  assert.doesNotMatch(tutorSource, /GROQ|API_KEY|apiKey|Bearer|sk-[A-Za-z0-9]/i);
  assert.doesNotMatch(tutorSource, /localStorage|sessionStorage|document\.cookie/i);
  assert.doesNotMatch(tutorSource, /\bsystem\s*:/i);
  assert.doesNotMatch(tutorSource, /Authorization|X-Request-ID/i);
  assert.doesNotMatch(appSource, /GROQ|API_KEY|apiKey|Bearer|sk-[A-Za-z0-9]/i);
  assert.doesNotMatch(appSource, /Authorization|X-Request-ID/i);
  assert.match(appSource, /state\.subject !== previousSubject && aiTutor\) aiTutor\.reset\(\)/);
});

test("textarea AI Tutor tumbuh 1 sampai 5 baris dan kembali ke 1 setelah reset", () => {
  const { elements, controller } = setup();
  elements.input.value = "satu\ndua\ntiga";
  elements.input.emit("input");
  assert.equal(elements.input.rows, 3);

  elements.input.value = Array.from({ length: 9 }, (_, index) => `baris-${index + 1}`).join("\n");
  elements.input.emit("input");
  assert.equal(elements.input.rows, 5);

  controller.reset();
  assert.equal(elements.input.rows, 1);
});

function extractAppSection(start, end) {
  const from = appSource.indexOf(start);
  const to = appSource.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`Bagian app.js tidak ditemukan: ${start}`);
  return appSource.slice(from, to);
}

function fakeAppElement() {
  const listeners = {};
  const classes = new Set();
  return {
    value: "",
    disabled: false,
    rows: 1,
    focusCount: 0,
    requestSubmitCount: 0,
    classList: {
      add: (...names) => names.forEach((name) => classes.add(name)),
      remove: (...names) => names.forEach((name) => classes.delete(name)),
      contains: (name) => classes.has(name),
      toggle: (name, force) => {
        const enabled = force === undefined ? !classes.has(name) : !!force;
        if (enabled) classes.add(name);
        else classes.delete(name);
        return enabled;
      }
    },
    addEventListener(type, handler) {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(handler);
    },
    emit(type, event = {}) {
      const payload = event;
      payload.type = type;
      if (!("target" in payload)) payload.target = this;
      (listeners[type] || []).forEach((handler) => handler(payload));
      return payload;
    },
    dispatchEvent(event) {
      return this.emit(event.type, event);
    },
    requestSubmit() {
      this.requestSubmitCount += 1;
      this.lastRequestSubmitEvent = {
        defaultPrevented: false,
        preventDefault() { this.defaultPrevented = true; }
      };
      return this.emit("submit", this.lastRequestSubmitEvent);
    },
    focus() {
      if (this.disabled) return;
      this.focusCount += 1;
    }
  };
}

function setupAppTutor(options = {}) {
  const ids = [
    "aiTutorForm", "aiTutorInput", "aiTutorSendBtn", "aiTutorSendLabel",
    "aiTutorLog", "aiTutorEmpty", "aiTutorStatusText", "aiTutorStatus",
    "aiTutorContext", "aiTutorResetBtn"
  ];
  const els = Object.fromEntries(ids.map((id) => [id, fakeAppElement()]));
  const calls = { submit: [], reset: 0, refresh: 0 };
  let resolveSubmit = null;
  const api = {
    resolveEndpoint: () => "/v1/ai/tutor",
    createController: () => ({
      submit: (value) => {
        calls.submit.push(value);
        if (!options.deferSubmit) return undefined;
        els.aiTutorInput.disabled = true;
        return new Promise((resolve) => {
          resolveSubmit = () => {
            els.aiTutorInput.disabled = false;
            resolve();
          };
        });
      },
      reset: () => { calls.reset += 1; },
      refreshContext: () => { calls.refresh += 1; }
    })
  };
  class FakeEvent {
    constructor(type) {
      this.type = type;
      this.defaultPrevented = false;
    }
    preventDefault() {
      this.defaultPrevented = true;
    }
  }
  const sandbox = {
    console,
    Event: FakeEvent,
    window: {
      AI_TUTOR: api,
      location: { protocol: "http:", hostname: "127.0.0.1" },
      matchMedia: (query) => ({ matches: query === "(pointer: coarse)" && !!options.coarse })
    },
    document: { createElement: () => fakeAppElement() },
    $: (id) => els[id],
    currentTutorContext: () => DEFAULT_CONTEXT
  };
  vm.createContext(sandbox);
  vm.runInContext(
    `let aiTutor = null;\n${extractAppSection("function mountAITutor()", "\n  function isJawaSubject(")}\nmountAITutor();`,
    sandbox
  );
  return { ...els, calls, finishSubmit: () => resolveSubmit && resolveSubmit() };
}

function fireEnter(input, overrides = {}) {
  let prevented = false;
  input.emit("keydown", {
    key: "Enter",
    shiftKey: false,
    ctrlKey: false,
    altKey: false,
    metaKey: false,
    isComposing: false,
    preventDefault() { prevented = true; },
    ...overrides
  });
  return prevented;
}

function fireSubmit(form) {
  let prevented = false;
  form.emit("submit", {
    preventDefault() { prevented = true; }
  });
  return prevented;
}

test("Enter di desktop mengirim lewat requestSubmit lalu mengosongkan dan mempertahankan fokus", () => {
  const { aiTutorInput, aiTutorForm, aiTutorSendBtn, calls } = setupAppTutor();
  aiTutorInput.value = "pertanyaan baru";
  const prevented = fireEnter(aiTutorInput);

  assert.equal(prevented, true);
  assert.equal(aiTutorForm.requestSubmitCount, 1);
  assert.equal(aiTutorForm.lastRequestSubmitEvent.defaultPrevented, true);
  assert.deepEqual(calls.submit, ["pertanyaan baru"]);
  assert.equal(aiTutorInput.value, "");
  assert.equal(aiTutorInput.focusCount, 1);
  assert.equal(aiTutorSendBtn.disabled, false);
});

test("fokus textarea kembali setelah pengiriman async selesai", async () => {
  const { aiTutorInput, aiTutorForm, calls, finishSubmit } = setupAppTutor({ deferSubmit: true });
  aiTutorInput.value = "pertanyaan async";
  const prevented = fireEnter(aiTutorInput);

  assert.equal(prevented, true);
  assert.equal(aiTutorForm.requestSubmitCount, 1);
  assert.deepEqual(calls.submit, ["pertanyaan async"]);
  assert.equal(aiTutorInput.value, "");
  assert.equal(aiTutorInput.disabled, true);
  assert.equal(aiTutorInput.focusCount, 0);

  finishSubmit();
  await Promise.resolve();

  assert.equal(aiTutorInput.disabled, false);
  assert.equal(aiTutorInput.focusCount, 1);
});

test("Shift+Enter, modifier lain, dan IME tidak mengirim serta tidak menghapus teks", () => {
  const { aiTutorInput, aiTutorForm, calls } = setupAppTutor();
  aiTutorInput.value = "baris satu";

  assert.equal(fireEnter(aiTutorInput, { shiftKey: true }), false);
  assert.equal(fireEnter(aiTutorInput, { ctrlKey: true }), false);
  assert.equal(fireEnter(aiTutorInput, { altKey: true }), false);
  assert.equal(fireEnter(aiTutorInput, { metaKey: true }), false);
  assert.equal(fireEnter(aiTutorInput, { isComposing: true }), false);

  assert.equal(aiTutorForm.requestSubmitCount, 0);
  assert.deepEqual(calls.submit, []);
  assert.equal(aiTutorInput.value, "baris satu");
});

test("Enter pada input kosong atau spasi saja tidak mengirim dan tidak mengubah teks", () => {
  const { aiTutorInput, aiTutorForm, calls } = setupAppTutor();
  aiTutorInput.value = "   \n  ";

  assert.equal(fireEnter(aiTutorInput), false);
  assert.equal(fireSubmit(aiTutorForm), true);

  assert.equal(aiTutorForm.requestSubmitCount, 0);
  assert.deepEqual(calls.submit, []);
  assert.equal(aiTutorInput.value, "   \n  ");
});

test("Enter saat menunggu balasan tidak mengirim dan tidak mengubah teks", () => {
  const { aiTutorInput, aiTutorForm, aiTutorSendBtn, calls } = setupAppTutor();
  aiTutorInput.value = "pertanyaan";
  aiTutorSendBtn.disabled = true;

  assert.equal(fireEnter(aiTutorInput), false);
  assert.equal(fireSubmit(aiTutorForm), true);

  assert.equal(aiTutorForm.requestSubmitCount, 0);
  assert.deepEqual(calls.submit, []);
  assert.equal(aiTutorInput.value, "pertanyaan");
});

test("perangkat coarse pointer memakai Enter sebagai baris baru dan tombol Kirim tetap mengirim", () => {
  const { aiTutorInput, aiTutorForm, calls } = setupAppTutor({ coarse: true });
  aiTutorInput.value = "satu\ndua";

  assert.equal(fireEnter(aiTutorInput), false);
  assert.equal(aiTutorForm.requestSubmitCount, 0);
  assert.deepEqual(calls.submit, []);
  assert.equal(aiTutorInput.value, "satu\ndua");

  assert.equal(fireSubmit(aiTutorForm), true);
  assert.deepEqual(calls.submit, ["satu\ndua"]);
  assert.equal(aiTutorInput.value, "");
  assert.equal(aiTutorInput.focusCount, 1);
});

test("petunjuk pintasan keyboard hanya tampil di desktop", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const components = fs.readFileSync(path.join(__dirname, "..", "styles/components.css"), "utf8");
  assert.match(html, /id="aiTutorShortcutHint"[^>]*>Enter kirim · Shift\+Enter baris baru</);
  assert.match(components, /\.ai-tutor-shortcut-hint\s*\{[^}]*display:\s*none/);
  assert.match(components, /@media\s*\(pointer:\s*fine\)[\s\S]*?\.ai-tutor-shortcut-hint\s*\{[^}]*display:\s*block/);
});

test("handleKeydown global tidak menjawab soal atau pindah soal saat fokus di textarea", () => {
  const handlerSource = extractAppSection("function handleKeydown(event)", "\n  function bindEvents()");
  const selections = [];
  const navigations = [];
  let prevented = 0;
  const sandbox = {
    console,
    state: { creatorMode: false, status: "running", current: 0 },
    LETTERS: ["A", "B", "C", "D", "E"],
    $: () => fakeAppElement(),
    selectAnswer: (value) => selections.push(value),
    goTo: (index) => navigations.push(index),
    openPinModal: () => {},
    disableCreatorMode: () => {},
    closeModal: () => {},
    closeQuestionModal: () => {},
    closeSubjectMenu: () => {},
    closeMobileNav: () => {},
    showTermPopover: () => {}
  };
  vm.createContext(sandbox);
  vm.runInContext(handlerSource, sandbox);
  for (const key of ["A", "a", " ", "ArrowRight", "ArrowLeft", "1"]) {
    sandbox.handleKeydown({
      altKey: false,
      shiftKey: false,
      key,
      target: { matches: () => true },
      preventDefault: () => { prevented += 1; }
    });
  }

  assert.equal(prevented, 0);
  assert.deepEqual(selections, []);
  assert.deepEqual(navigations, []);
});
