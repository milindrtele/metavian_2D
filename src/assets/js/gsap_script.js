document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(TextPlugin);

  const whatwedoHeading = document.querySelector(".whatwedoHeading");

  gsap.to(whatwedoHeading, {
    text: {
      value:
        'STEP INTO <span class="text-grape">THE</span><br /><span class="text-grape">FUTURE</span> WITH US',
    },
    duration: 1,
  });
});