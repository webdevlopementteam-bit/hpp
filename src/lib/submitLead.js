// Shared Web3Forms submit helper (same access keys as the contact page).
const WEB3FORMS_ACCESS_KEYS = [
  "bce73fc1-339e-48a1-bc67-8625d14201d5",
  "762d591d-16e7-4037-af51-e828c048f003",
];

export async function submitLead(formData) {
  const results = await Promise.all(
    WEB3FORMS_ACCESS_KEYS.map((key) => {
      const data = new FormData();
      for (const [k, v] of formData.entries()) data.append(k, v);
      data.append("access_key", key);
      data.append("from_name", "aircooledoilcooler");
      return fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      })
        .then((res) => res.json())
        .catch(() => ({ success: false }));
    })
  );
  return results.some((result) => result.success);
}
