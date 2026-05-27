

export const startPayment = async (cartTotal: number) => {
  if (!cartTotal) return;

  const form = document.createElement("form");
  form.method = "POST";
  form.action = "https://vascontactapi.webluna.org/payment/start";

  const fields = {
    amount: cartTotal,
    browserData: JSON.stringify({
      height: 720,
      width: 1280,
      timezone: 0,
    }),
    mobilePhone: JSON.stringify({
      cc: "994",
      subscriber: "5077777777",
    }),
  };

  Object.entries(fields).forEach(([key, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = String(value);
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();

};

