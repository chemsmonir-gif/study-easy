(() => {
  const languages = [
    "HTML/CSS", "JavaScript", "TypeScript", "Python", "C", "C++", "Java", "C#",
    "React", "React Native", "Linux", "Ubuntu Server", "Networking"
  ];
  const modes = [
    ["beginner", "Beginner"],
    ["practice", "Practice"],
    ["project", "Project"],
    ["debugging", "Debugging"]
  ];
  const state = {
    client: null, user: null, page: null, tab: "chat", conversation: null,
    conversations: [], messages: [], preferences: {
      difficulty: "beginner", preferred_language: "JavaScript",
      memory_enabled: true, memory_notes: ""
    },
    challenge: null, attempts: [], loading: false, challengeLoading: false,
    error: "", challengeFeedback: "", reveal: false
  };
  const root = document.getElementById("page-content");
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const selected = (value, current) => value === current ? " selected" : "";

  function formatMessage(text) {
    const blocks = String(text).split(/```([\w#+.-]*)\n?([\s\S]*?)```/g);
    let html = "";
    for (let index = 0; index < blocks.length; index += 3) {
      html += formatText(blocks[index] || "");
      if (index + 1 < blocks.length) {
        const language = (blocks[index + 1] || "").replace(/[^a-zA-Z0-9#+.-]/g, "");
        const code = blocks[index + 2] || "";
        html += `<div class="tutor-code"><button class="tutor-copy" data-tutor-copy="${encodeURIComponent(code)}">Copy code</button><pre><code class="language-${language}">${escapeHtml(code)}</code></pre></div>`;
      }
    }
    return html;
  }
  function formatText(text) {
    return escapeHtml(text)
      .replace(/`([^`\n]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }
  function highlightCode() {
    if (window.hljs) root.querySelectorAll(".tutor-code code").forEach(block => window.hljs.highlightElement(block));
  }
  function renderMessage(message) {
    const isAssistant = message.role === "assistant";
    return `<article class="tutor-message ${isAssistant ? "assistant" : "student"}">
      <div class="tutor-message-avatar">${isAssistant ? "✦" : "You"}</div>
      <div class="tutor-message-content"><div class="tutor-message-heading">${isAssistant ? "Study Easy tutor" : "You"}</div>
      <div class="tutor-prose">${formatMessage(message.content)}</div>
      ${isAssistant ? `<button class="tutor-save" data-tutor-save="${message.id}" aria-pressed="${message.saved ? "true" : "false"}">${message.saved ? "Saved" : "☆ Save explanation"}</button>` : ""}</div>
    </article>`;
  }
  function renderChat() {
    const conversation = state.conversation;
    const language = state.preferences.preferred_language;
    const mode = conversation?.mode || "beginner";
    return `<section class="tutor-workspace">
      <aside class="tutor-history panel-card">
        <div class="tutor-history-heading"><strong>Conversations</strong><button class="button button-quiet" data-tutor-new>+ New</button></div>
        <div class="tutor-history-list">${state.conversations.length ? state.conversations.map(item =>
          `<div class="tutor-history-row ${item.id === conversation?.id ? "active" : ""}">
            <button data-tutor-open="${item.id}" title="${escapeHtml(item.title)}"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.mode)} · ${new Date(item.updated_at).toLocaleDateString()}</small></button>
            <button class="tutor-delete" data-tutor-delete="${item.id}" aria-label="Delete ${escapeHtml(item.title)}">×</button>
          </div>`).join("") : `<p class="tutor-history-empty">Your private conversations will appear here.</p>`}</div>
        <button class="tutor-clear-all" data-tutor-clear-all>Delete all chat history</button>
      </aside>
      <section class="tutor-chat-panel panel-card">
        <div class="tutor-chat-heading"><div><strong>${escapeHtml(conversation?.title || "A new conversation")}</strong><small>Saved privately to your account · processed by the configured AI provider</small></div>
          <div class="tutor-chat-actions">${conversation ? `<button class="text-button" data-tutor-clear>Clear chat</button><button class="text-button tutor-delete-link" data-tutor-delete="${conversation.id}">Delete</button>` : ""}</div>
        </div>
        <div class="tutor-controls">
          <label>Learning mode<select id="tutor-mode">${modes.map(([value, label]) => `<option value="${value}"${selected(value, mode)}>${label}</option>`).join("")}</select></label>
          <label>Language / topic<select id="tutor-language">${languages.map(languageOption => `<option${selected(languageOption, language)}>${languageOption}</option>`).join("")}</select></label>
        </div>
        <div class="tutor-messages" id="tutor-messages">${state.messages.length
          ? state.messages.map(renderMessage).join("")
          : `<div class="tutor-empty"><div class="tutor-empty-icon">✦</div><h2>What would you like to learn?</h2><p>Ask a question, paste code to debug, or explore a new programming concept.</p><div class="tutor-suggestions"><button data-tutor-prompt="Explain variables with a tiny example">Explain a concept</button><button data-tutor-prompt="Give me a short ${escapeHtml(language)} practice exercise. Start with a hint, not the solution.">Give me practice</button><button data-tutor-prompt="Help me plan a small beginner project in three steps">Plan a project</button></div></div>`}
          ${state.loading ? `<div class="tutor-thinking"><span></span><span></span><span></span> The tutor is thinking…</div>` : ""}
          ${state.error ? `<p class="tutor-error" role="alert">${escapeHtml(state.error)}</p>` : ""}
        </div>
        <form id="tutor-chat-form" class="tutor-composer">
          <textarea name="message" rows="3" maxlength="12000" required placeholder="${mode === "debugging" ? "Paste code or a terminal error and describe what you expected…" : "Ask your programming question…"}"></textarea>
          <div class="tutor-composer-footer"><small>AI can make mistakes. Don’t include passwords or private keys.</small><button class="button button-primary" type="submit"${state.loading ? " disabled" : ""}>${state.loading ? "Thinking…" : "Send message"} <span>→</span></button></div>
        </form>
      </section>
    </section>
    <section class="tutor-memory panel-card">
      <div><h2>Your tutor memory</h2><p>Choose whether the tutor may use your learning preferences and notes. You can turn this off or erase them any time.</p></div>
      <form id="tutor-preferences-form">
        <label class="tutor-memory-toggle"><input type="checkbox" name="memory_enabled"${state.preferences.memory_enabled ? " checked" : ""}> Use my learning notes in tutor answers</label>
        <label>Preferred difficulty<select name="difficulty"><option value="beginner"${selected("beginner", state.preferences.difficulty)}>Beginner</option><option value="intermediate"${selected("intermediate", state.preferences.difficulty)}>Intermediate</option><option value="advanced"${selected("advanced", state.preferences.difficulty)}>Advanced</option></select></label>
        <label>Learning notes<textarea name="memory_notes" maxlength="1000" rows="2" placeholder="For example: I learn best from short Python examples.">${escapeHtml(state.preferences.memory_notes)}</textarea></label>
        <button class="button button-quiet" type="submit">Save privacy & learning preferences</button>
      </form>
    </section>`;
  }
  function renderExplainer() {
    return `<section class="tutor-tool-card panel-card"><div class="eyebrow">AI CODE EXPLAINER</div><h2>Make unfamiliar code easier to understand</h2><p>Get its purpose, a line-by-line explanation, key variables and functions, improvement ideas, and a simpler beginner version.</p>
      <form id="tutor-explain-form" class="tutor-tool-form"><label>Programming language<select name="language">${languages.map(language => `<option${selected(language, state.preferences.preferred_language)}>${language}</option>`).join("")}</select></label>
      <label>Your code<textarea name="code" rows="13" maxlength="12000" required spellcheck="false" placeholder="Paste code here…"></textarea></label><button class="button button-primary" type="submit"${state.loading ? " disabled" : ""}>${state.loading ? "Explaining…" : "Explain my code"}</button>
      ${state.loading ? `<p class="tutor-thinking"><span></span><span></span><span></span> The tutor is analyzing your code…</p>` : ""}
      ${state.error ? `<p class="tutor-error" role="alert">${escapeHtml(state.error)}</p>` : ""}
      ${state.explanation ? `<article class="tutor-explanation tutor-prose">${formatMessage(state.explanation)}</article><button class="button button-quiet" data-tutor-save-explanation${state.savingExplanation ? " disabled" : ""}>${state.savingExplanation ? "Saving…" : "Save to conversation history"}</button>` : ""}</form></section>`;
  }
  function renderChallenge() {
    const challenge = state.challenge;
    return `<section class="tutor-tool-card panel-card"><div class="eyebrow">DAILY CODING CHALLENGE</div><h2>One small challenge, every day</h2><p>Fresh AI-generated practice in a rotating language and difficulty. Submit your work for feedback and earn XP for a correct answer.</p>
      ${state.challengeLoading ? `<div class="tutor-thinking"><span></span><span></span><span></span> Loading today’s challenge…</div>` : ""}
      ${state.error ? `<p class="tutor-error" role="alert">${escapeHtml(state.error)}</p>` : ""}
      ${challenge ? `<div class="challenge-heading"><div><span class="challenge-language">${escapeHtml(challenge.language)}</span><span class="challenge-level ${escapeHtml(challenge.difficulty)}">${escapeHtml(challenge.difficulty)}</span></div><small>${escapeHtml(challenge.challenge_date)} · UTC</small></div>
        <h3>${escapeHtml(challenge.title)}</h3><p class="challenge-prompt">${escapeHtml(challenge.prompt)}</p>
        <form id="tutor-challenge-form"><label>Your solution<textarea name="answer" rows="10" maxlength="12000" required spellcheck="false" placeholder="${escapeHtml(challenge.starter_code || "Write your answer here…")}">${escapeHtml(state.challengeAnswer ?? challenge.starter_code ?? "")}</textarea></label><button class="button button-primary" type="submit"${state.loading ? " disabled" : ""}>${state.loading ? "Checking…" : "Submit answer"}</button></form>
        <div class="challenge-actions"><button class="text-button" data-tutor-hint>Show a hint</button><button class="text-button" data-tutor-solution>Reveal solution</button></div>
        ${state.hint ? `<div class="challenge-hint"><strong>Hint</strong><p>${escapeHtml(state.hint)}</p></div>` : ""}
        ${state.reveal ? `<div class="challenge-solution"><strong>One possible solution</strong><pre><code>${escapeHtml(state.solution || "")}</code></pre></div>` : ""}
        ${state.challengeFeedback ? `<p class="challenge-feedback" role="status">${escapeHtml(state.challengeFeedback)}</p>` : ""}
        ${state.attempts.length ? `<div class="challenge-history"><h3>Your challenge history</h3>${state.attempts.map(attempt => `<div><span>${escapeHtml(attempt.challenge_date)} · ${new Date(attempt.created_at).toLocaleString()}</span><strong>${attempt.is_correct ? "Correct" : "Keep practicing"}${attempt.xp_awarded ? ` · +${attempt.xp_awarded} XP` : ""}</strong></div>`).join("")}</div>` : ""}`
        : !state.challengeLoading ? `<p class="tutor-empty-note">Could not load today’s challenge. Check the tutor configuration and try again.</p>` : ""}
    </section>`;
  }
  function render() {
    if (!root) return;
    const tabs = [["chat", "Tutor chat"], ["explain", "Explain code"], ["challenge", "Daily challenge"]];
    root.innerHTML = `<div class="eyebrow">YOUR PERSONAL AI PROGRAMMING COACH</div><h1 class="page-title">AI programming tutor</h1><p class="page-intro">Learn by asking, practicing, building, and debugging — with explanations tailored to you. Tutor questions and code are processed by the configured AI provider; never submit passwords or API keys.</p>
      <nav class="tutor-tabs" aria-label="Tutor tools">${tabs.map(([id, title]) => `<button class="tutor-tab ${state.tab === id ? "active" : ""}" data-tutor-tab="${id}">${title}</button>`).join("")}</nav>
      ${state.tab === "chat" ? renderChat() : state.tab === "explain" ? renderExplainer() : renderChallenge()}`;
    highlightCode();
    if (state.tab === "chat") {
      const feed = document.getElementById("tutor-messages");
      if (feed) feed.scrollTop = feed.scrollHeight;
    }
  }
  function setError(message) {
    state.error = message;
    render();
  }
  async function loadConversations() {
    const { data, error } = await state.client.from("ai_tutor_conversations")
      .select("id,title,mode,updated_at").eq("user_id", state.user.id).order("updated_at", { ascending: false }).limit(50);
    if (error) throw error;
    state.conversations = data || [];
  }
  async function loadPreferences() {
    const { data, error } = await state.client.from("ai_tutor_preferences")
      .select("difficulty,preferred_language,memory_enabled,memory_notes").eq("user_id", state.user.id).maybeSingle();
    if (error) throw error;
    if (data) state.preferences = data;
  }
  async function loadMessages(conversationId) {
    const { data, error } = await state.client.from("ai_tutor_messages")
      .select("id,role,content,saved,created_at").eq("conversation_id", conversationId)
      .eq("user_id", state.user.id).order("created_at", { ascending: true }).limit(100);
    if (error) throw error;
    state.messages = data || [];
  }
  async function invokeTutor(body) {
    const { data, error } = await state.client.functions.invoke("ai-tutor", { body });
    if (error) {
      let message = error.message;
      if (error.context instanceof Response) {
        try {
          const details = await error.context.json();
          if (details.error) message = details.error;
        } catch (parseError) {
          console.warn("Could not read the AI tutor error response:", parseError);
        }
      }
      throw new Error(message);
    }
    if (data?.error) throw new Error(data.error);
    return data;
  }
  async function openConversation(id) {
    const conversation = state.conversations.find(item => item.id === id);
    if (!conversation) return;
    state.conversation = conversation;
    state.error = "";
    await loadMessages(id);
    render();
  }
  async function createConversation() {
    const mode = document.getElementById("tutor-mode")?.value || "beginner";
    const { data, error } = await state.client.from("ai_tutor_conversations")
      .insert({ user_id: state.user.id, title: "New conversation", mode }).select("id,title,mode,updated_at").single();
    if (error) throw error;
    state.conversation = data;
    state.messages = [];
    await loadConversations();
    render();
  }
  async function deleteConversation(id) {
    const { error } = await state.client.from("ai_tutor_conversations").delete()
      .eq("id", id).eq("user_id", state.user.id);
    if (error) throw error;
    if (state.conversation?.id === id) { state.conversation = null; state.messages = []; }
    await loadConversations();
    render();
  }
  async function sendTutorQuestion(text, task = "chat") {
    if (!text.trim() || state.loading) return;
    state.loading = true;
    state.error = "";
    const mode = document.getElementById("tutor-mode")?.value || state.conversation?.mode || "beginner";
    const language = document.getElementById("tutor-language")?.value || state.preferences.preferred_language;
    render();
    try {
      if (!state.conversation) await createConversation();
      const userMessage = { conversation_id: state.conversation.id, user_id: state.user.id, role: "user", content: text };
      const { data: savedUserMessage, error: saveUserError } = await state.client.from("ai_tutor_messages").insert(userMessage).select("id,role,content,saved,created_at").single();
      if (saveUserError) throw saveUserError;
      state.messages.push(savedUserMessage);
      render();
      const response = await invokeTutor({
        action: "chat", task, mode, language,
        messages: state.messages.slice(-14).map(({ role, content }) => ({ role, content }))
      });
      if (!response?.response) throw new Error("The AI tutor returned no answer.");
      const { data: assistantMessage, error: saveAssistantError } = await state.client.from("ai_tutor_messages")
        .insert({ conversation_id: state.conversation.id, user_id: state.user.id, role: "assistant", content: response.data.response })
        .select("id,role,content,saved,created_at").single();
      if (saveAssistantError) throw saveAssistantError;
      state.messages.push(assistantMessage);
      const title = state.messages.find(item => item.role === "user")?.content.replace(/\s+/g, " ").slice(0, 55) || "New conversation";
      const updated = await state.client.from("ai_tutor_conversations")
        .update({ title, mode, updated_at: new Date().toISOString() }).eq("id", state.conversation.id).eq("user_id", state.user.id);
      if (updated.error) throw updated.error;
      state.conversation = { ...state.conversation, title, mode, updated_at: new Date().toISOString() };
      await loadConversations();
    } catch (error) {
      console.error("Tutor request failed:", error);
      state.error = error.message || "The tutor request failed. Please try again.";
    } finally {
      state.loading = false;
      render();
    }
  }
  async function runExplainer(language, code) {
    state.loading = true; state.error = ""; state.explanation = "";
    state.explanationCode = code;
    state.explanationLanguage = language;
    render();
    try {
      const data = await invokeTutor({
        action: "chat", task: "explain", mode: "beginner", language,
        messages: [{ role: "user", content: code }]
      });
      if (!data?.response) throw new Error("The AI tutor returned no explanation.");
      state.explanation = data.response;
    } catch (error) {
      console.error("Code explanation failed:", error);
      state.error = error.message || "The code could not be explained. Please try again.";
    } finally {
      state.loading = false;
      render();
    }
  }
  async function saveExplanation() {
    if (!state.explanation || !state.explanationCode || state.savingExplanation) return;
    state.savingExplanation = true;
    state.error = "";
    render();
    try {
      const title = `Explain ${state.explanationLanguage} code`.slice(0, 55);
      const { data: conversation, error: conversationError } = await state.client.from("ai_tutor_conversations")
        .insert({ user_id: state.user.id, title, mode: "beginner" }).select("id,title,mode,updated_at").single();
      if (conversationError) throw conversationError;
      const { error: messageError } = await state.client.from("ai_tutor_messages").insert([
        {
          conversation_id: conversation.id, user_id: state.user.id, role: "user",
          content: `Please explain this ${state.explanationLanguage} code:\n\n${state.explanationCode}`
        },
        { conversation_id: conversation.id, user_id: state.user.id, role: "assistant", content: state.explanation }
      ]);
      if (messageError) {
        const cleanup = await state.client.from("ai_tutor_conversations").delete().eq("id", conversation.id).eq("user_id", state.user.id);
        if (cleanup.error) console.error("Could not clean up an empty tutor conversation:", cleanup.error);
        throw messageError;
      }
      state.conversation = conversation;
      state.tab = "chat";
      await Promise.all([loadConversations(), loadMessages(conversation.id)]);
    } catch (error) {
      console.error("Could not save code explanation:", error);
      state.error = error.message || "The code explanation could not be saved.";
    } finally {
      state.savingExplanation = false;
      render();
    }
  }
  async function savePreferences(form) {
    const values = new FormData(form);
    const preferences = {
      user_id: state.user.id,
      difficulty: values.get("difficulty"),
      preferred_language: state.preferences.preferred_language,
      memory_enabled: values.get("memory_enabled") === "on",
      memory_notes: String(values.get("memory_notes") || "").slice(0, 1000),
      updated_at: new Date().toISOString(),
    };
    const { error } = await state.client.from("ai_tutor_preferences").upsert(preferences, { onConflict: "user_id" });
    if (error) throw error;
    state.preferences = preferences;
    state.error = "";
    render();
  }
  async function loadChallenge(action = "challenge") {
    state.challengeLoading = true; state.error = ""; state.challengeFeedback = ""; state.hint = ""; state.reveal = false;
    render();
    try {
      const data = await invokeTutor({ action });
      if (state.challenge?.challenge_date !== data.challenge?.challenge_date) state.challengeAnswer = "";
      state.challenge = data.challenge;
      if (data.solution) { state.solution = data.solution; state.reveal = true; }
      const attempts = await state.client.from("ai_tutor_challenge_attempts")
        .select("id,challenge_date,is_correct,xp_awarded,created_at").eq("user_id", state.user.id)
        .order("created_at", { ascending: false }).limit(20);
      if (attempts.error) throw attempts.error;
      state.attempts = attempts.data || [];
    } catch (error) {
      console.error("Daily challenge failed:", error);
      state.error = error.message || "The daily challenge could not be loaded.";
    } finally {
      state.challengeLoading = false;
      render();
    }
  }
  async function submitChallenge(answer) {
    state.challengeAnswer = answer;
    state.loading = true; state.error = ""; state.challengeFeedback = "";
    render();
    try {
      const data = await invokeTutor({ action: "submitChallenge", answer });
      state.challengeFeedback = `${data.correct ? "Correct!" : "Not quite yet."} ${data.feedback}${data.xp_awarded ? ` You earned ${data.xp_awarded} XP.` : data.correct ? " You already earned today’s XP." : ""}`;
      await loadChallengeAttempts();
    } catch (error) {
      console.error("Challenge submission failed:", error);
      state.error = error.message || "Your answer could not be checked.";
    } finally {
      state.loading = false;
      render();
    }
  }
  async function loadChallengeAttempts() {
    if (!state.challenge) return;
    const { data, error } = await state.client.from("ai_tutor_challenge_attempts")
      .select("id,challenge_date,is_correct,xp_awarded,created_at").eq("user_id", state.user.id)
      .order("created_at", { ascending: false }).limit(20);
    if (error) throw error;
    state.attempts = data || [];
  }
  function showError(error) {
    console.error("AI tutor action failed:", error);
    state.error = error.message || "This action failed. Please try again.";
    render();
  }

  document.addEventListener("click", async event => {
    const button = event.target.closest("[data-tutor-tab],[data-tutor-new],[data-tutor-open],[data-tutor-delete],[data-tutor-clear],[data-tutor-clear-all],[data-tutor-prompt],[data-tutor-copy],[data-tutor-save],[data-tutor-save-explanation],[data-tutor-hint],[data-tutor-solution]");
    if (!button || !root.contains(button)) return;
    try {
      if (button.dataset.tutorTab) {
        state.tab = button.dataset.tutorTab; state.error = "";
        if (state.tab === "challenge" && !state.challenge) { await loadChallenge(); return; }
        render(); return;
      }
      if (button.hasAttribute("data-tutor-new")) { await createConversation(); return; }
      if (button.dataset.tutorOpen) { await openConversation(button.dataset.tutorOpen); return; }
      if (button.dataset.tutorDelete) { await deleteConversation(button.dataset.tutorDelete); return; }
      if (button.hasAttribute("data-tutor-clear")) {
        if (!state.conversation) return;
        const { error } = await state.client.from("ai_tutor_messages").delete().eq("conversation_id", state.conversation.id).eq("user_id", state.user.id);
        if (error) throw error;
        state.messages = []; state.error = ""; render(); return;
      }
      if (button.hasAttribute("data-tutor-clear-all")) {
        const { error } = await state.client.from("ai_tutor_conversations").delete().eq("user_id", state.user.id);
        if (error) throw error;
        state.conversation = null; state.messages = []; state.conversations = []; render(); return;
      }
      if (button.dataset.tutorPrompt) { await sendTutorQuestion(button.dataset.tutorPrompt); return; }
      if (button.dataset.tutorCopy) {
        await navigator.clipboard.writeText(decodeURIComponent(button.dataset.tutorCopy));
        button.textContent = "Copied!";
        return;
      }
      if (button.dataset.tutorSave) {
        const message = state.messages.find(item => item.id === button.dataset.tutorSave);
        if (!message) return;
        const { error } = await state.client.from("ai_tutor_messages").update({ saved: !message.saved })
          .eq("id", message.id).eq("user_id", state.user.id);
        if (error) throw error;
        message.saved = !message.saved; render(); return;
      }
      if (button.hasAttribute("data-tutor-save-explanation")) { await saveExplanation(); return; }
      if (button.hasAttribute("data-tutor-hint")) {
        if (!state.challenge) return;
        state.hint = "Loading a hint…"; render();
        const data = await invokeTutor({ action: "hint" });
        state.hint = data.hint; state.error = ""; render(); return;
      }
      if (button.hasAttribute("data-tutor-solution")) {
        if (!state.challenge) return;
        state.challengeLoading = true; render();
        const data = await invokeTutor({ action: "reveal" });
        state.solution = data.solution; state.reveal = true; state.error = ""; state.challengeLoading = false; render();
      }
    } catch (error) {
      state.challengeLoading = false;
      showError(error);
    }
  });
  document.addEventListener("change", async event => {
    if (!root.contains(event.target)) return;
    if (event.target.id === "tutor-language") {
      state.preferences.preferred_language = event.target.value;
      try {
        const { error } = await state.client.from("ai_tutor_preferences").upsert({
          user_id: state.user.id, ...state.preferences, updated_at: new Date().toISOString()
        }, { onConflict: "user_id" });
        if (error) throw error;
      } catch (error) { showError(error); }
    }
    if (event.target.id === "tutor-mode" && state.conversation) {
      try {
        const { error } = await state.client.from("ai_tutor_conversations").update({ mode: event.target.value })
          .eq("id", state.conversation.id).eq("user_id", state.user.id);
        if (error) throw error;
        state.conversation.mode = event.target.value;
      } catch (error) { showError(error); }
    }
  });
  document.addEventListener("input", event => {
    if (event.target.matches('#tutor-challenge-form textarea[name="answer"]')) state.challengeAnswer = event.target.value;
  });
  document.addEventListener("submit", async event => {
    const form = event.target;
    if (!root.contains(form)) return;
    if (form.id === "tutor-chat-form") {
      event.preventDefault();
      const text = new FormData(form).get("message");
      await sendTutorQuestion(String(text || ""));
    } else if (form.id === "tutor-explain-form") {
      event.preventDefault();
      const values = new FormData(form);
      const code = String(values.get("code") || "").trim();
      if (code) await runExplainer(String(values.get("language")), code);
    } else if (form.id === "tutor-preferences-form") {
      event.preventDefault();
      try { await savePreferences(form); }
      catch (error) { showError(error); }
    } else if (form.id === "tutor-challenge-form") {
      event.preventDefault();
      await submitChallenge(String(new FormData(form).get("answer") || ""));
    }
  });

  window.StudyEasyTutor = {
    async render(client, user) {
      state.client = client;
      state.user = user;
      state.tab = "chat";
      state.conversation = null;
      state.messages = [];
      state.error = "";
      state.explanation = "";
      if (!client || !user) {
        root.innerHTML = `<div class="eyebrow">YOUR PERSONAL AI PROGRAMMING COACH</div><h1 class="page-title">AI programming tutor</h1><div class="auth-config-warning"><strong>Sign in to use your private AI tutor.</strong><p>Your conversations and learning preferences are saved to your Study Easy account. <button class="inline-link" data-page="login">Log in</button> or <button class="inline-link" data-page="register">create an account</button>.</p></div>`;
        return;
      }
      try {
        await Promise.all([loadConversations(), loadPreferences()]);
        if (state.conversations.length) {
          state.conversation = state.conversations[0];
          await loadMessages(state.conversation.id);
        }
      } catch (error) {
        console.error("Could not load tutor history:", error);
        state.error = `Tutor data could not be loaded: ${error.message}`;
      }
      render();
    }
  };
})();
