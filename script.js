/** @type {import("https://cdn.skypack.dev/gsap")} */
const gsap = window.gsap;

$("#convertButton").click(function () {
  const amount = $("#amount").val();
  const from = $("#fromCurrency").val();
  const to = $("#toCurrency").val();
  const resultDiv = $("#result");

  if (!amount) {
    resultDiv.text("ga diisi kan? salahin akbar😡");
    return;
  }

  $.ajax({
    url: `https://currency-conversion-and-exchange-rates.p.rapidapi.com/latest?base=${from}`,
    method: "GET",
    headers: {
      "x-rapidapi-key": "1cf6c94ca4msh39665c60734fbbdp1004a1jsnc3e3ae2d7f6d",
      "x-rapidapi-host":
        "currency-conversion-and-exchange-rates.p.rapidapi.com",
    },
    success: function (response) {
      const rate = response.rates[to];

      if (rate) {
        const finalAmount = amount * rate;
        resultDiv.text(
          `${amount} ${from} = ${finalAmount.toLocaleString()} ${to}`
        );
      } else {
        resultDiv.text("nahh API-nya gatau kemana");
      }
    },
    error: function () {
      resultDiv.text("JAHAHAH ERROR AOWKOK");
    },
  });
});

gsap.from("#convertButton", {
  opacity: 0,
  y: 10,
  duration: 1,
  ease: "power1.inOut",
});

const h3split = new SplitText(".h3withclass", { type: "chars" });

gsap.from(h3split.chars, {
  letterSpacing: -10,
  y: 55,
  duration: 0.4,
  stagger: 0.02,
  ease: "power1.Out",
});

gsap.from("#recTangle", {
  y: 50,
  duration: 0.5,
  ease: "power1.inOut",
})