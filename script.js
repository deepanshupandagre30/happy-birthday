const birthdayText = document.getElementById("birthdayText");
birthdayText.innerHTML = `
    <div id="mainTitle">Happy Birthday, Anishaaa</div>
    <div id="subTitle">Make a wish and blow candles.</div>
    `;

document.addEventListener("keydown", (event) => {
    if (event.code === "KeyB" && !event.repeat) {
        // console.log("B key pressed once");
        blowOutCandles();
    }
});

function blowOutCandles() {
    const candles = document.querySelectorAll(".candle");
    candles.forEach((candle) => {
        const delay = Math.random() * 1000;
        setTimeout(() => {
        // colors.forEach((color) => {
        //     if (candle.classList.contains(color)) {
        //     candle.classList.add("blown");
        //     }
        // });
        candle.classList.add("blown");
        }, delay);
    });

    // Update subTitle after short delay
    setTimeout(() => {
        const subTitle = document.getElementById("subTitle");
        subTitle.textContent = `Yayy! Wishing you the happiest birthday ever!! 🥳`;
    }, 1200);
}