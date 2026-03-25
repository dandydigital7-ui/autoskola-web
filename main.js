const form = document.querySelector("#contact-form");
const statusNode = document.querySelector("#form-status");
const yearNode = document.querySelector("#year");

if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

if (form && statusNode) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      interest: String(formData.get("interest") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    if (
      !payload.name ||
      !payload.email ||
      !payload.phone ||
      !payload.interest ||
      !payload.message
    ) {
      statusNode.textContent = "Vyplňte prosím všechna pole formuláře.";
      return;
    }

    statusNode.textContent = "Odesílám zprávu...";

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error || "Nepodařilo se odeslat formulář.");
      }

      statusNode.textContent =
        "Děkujeme, zpráva byla odeslána. Brzy se vám ozveme.";
      form.reset();
    } catch (error) {
      statusNode.textContent =
        "Odeslání selhalo. Zkuste to prosím znovu nebo zavolejte na 603 236 334.";
      console.error(error);
    }
  });
}
