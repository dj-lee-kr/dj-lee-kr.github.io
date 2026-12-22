(() => {
  "use strict";
  const address = document.getElementById("email-address");
  const copyAddress = document.getElementById("copy-address");
  const form = document.getElementById("message-form");
  const status = document.getElementById("submission-status");
  const send = form.querySelector('[type="submit"]');
  const sendLabel = send.querySelector("span");
  const copyDraft = document.getElementById("copy-draft");
  const manual = document.getElementById("manual-copy");
  const fields = form.querySelectorAll("[required]");
  const filePreview = location.protocol === "file:";
  const accessKey = form.elements.access_key.value.trim();

  if (typeof portfolio !== "undefined") {
    const { cv } = portfolio;
    address.textContent = cv.email;
    document.getElementById("contact-school").textContent = cv.sections.Education[0].institution;
    document.getElementById("contact-location").textContent = cv.location;
  }
  const recipient = address.textContent.trim();

  let resetCopy;
  copyAddress.onclick = async () => {
    const feedback = copyAddress.nextElementSibling;
    const icon = copyAddress.querySelector("use");
    clearTimeout(resetCopy);
    try {
      await navigator.clipboard.writeText(recipient);
      icon.setAttribute("href", "#check");
      feedback.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "Copy the selected address.";
    }
    resetCopy = setTimeout(() => {
      feedback.textContent = "";
      icon.setAttribute("href", "#copy");
    }, 3000);
  };

  function draft() {
    const values = new FormData(form);
    const read = (key) => values.get(key).trim();
    return { name: read("sender"), email: read("email"), subject: read("subject"), message: read("message") };
  }
  function clearCopy() {
    manual.hidden = true;
    manual.value = "";
  }
  function setSending(pending) {
    send.disabled = pending;
    copyDraft.disabled = pending;
    sendLabel.textContent = pending ? "Sending…" : "Send message";
    for (const field of fields) field.readOnly = pending;
  }
  form.oninput = (event) => {
    event.target.setCustomValidity("");
    status.textContent = "";
    clearCopy();
  };
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (send.disabled || form.elements.botcheck.checked || !accessKey || filePreview) return;
    for (const field of fields) {
      if (!field.value.trim()) {
        field.setCustomValidity("Please fill in this field.");
        field.reportValidity();
        return;
      }
    }
    const { name, email, subject, message } = draft();
    clearCopy();
    setSending(true);
    status.textContent = "Sending your message…";
    const controller = new AbortController();
    const slow = setTimeout(() => {
      status.textContent = "The mail service is taking longer than usual. Please keep this page open.";
    }, 8000);
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        credentials: "omit",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          subject: "[dj-lee-kr] " + subject,
        }),
      });
      const result = await response.json();
      if (response.ok && result.success === true) {
        form.reset();
        status.textContent = "Thank you! Your message was submitted.";
      } else if (response.status === 429) {
        status.textContent = "Too many requests. Please try again later. Your draft is still here.";
      } else {
        status.textContent = "Your message couldn’t be sent. Your draft is still here. Please try again later.";
      }
    } catch {
      status.textContent = "We couldn’t confirm delivery. Your draft is still here. You can copy it or try again later.";
    } finally {
      clearTimeout(slow);
      clearTimeout(timer);
      setSending(false);
    }
  };
  if (filePreview) document.getElementById("file-hint").hidden = false;
  document.getElementById("setup-hint").hidden = filePreview || Boolean(accessKey);
  send.disabled = send.hidden = filePreview || !accessKey;
  copyDraft.onclick = async () => {
    const { name, email, subject, message } = draft();
    const signature = [name, email].filter(Boolean).join("\r\n");
    const body = [message.replace(/\r?\n/g, "\r\n"), signature].filter(Boolean).join("\r\n\r\n");
    if (!subject && !body) {
      form.elements.message.focus();
      status.textContent = "Write a message before copying your draft.";
      return;
    }
    const text = `To: ${recipient}\r\nSubject: ${subject}\r\n\r\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = "Draft copied.";
    } catch {
      status.textContent = "Copy the selected draft.";
      manual.hidden = false;
      manual.value = text;
      manual.select();
    }
  };
})();
