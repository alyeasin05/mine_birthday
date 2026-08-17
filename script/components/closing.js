(function () {
  window.Components = window.Components || {};

  window.Components.closing = {
    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-closing";

      div.innerHTML = `
        <p class="closing-text">${
          section.text || "Okay, now come back and tell me if you liked it."
        }</p>

        <p class="replay-btn" id="replay">${
          section.replayText || "Or click, if you want to watch it again."
        }</p>

        <p class="last-smile">
          <span class="immature-text">Immature</span>
          <span class="smile-emoji">:)</span>
        </p>
      `;

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const ideaIn = {
        opacity: 0,
        y: -20,
        rotationX: 5,
        skewX: "15deg"
      };

      tl.from(el.querySelectorAll("p"), {
        duration: 1,
        ...ideaIn,
        stagger: 1.2,
      })

      .set(el.querySelector("#replay"), {
        pointerEvents: "auto"
      })

      // Immature → only fade in
      .from(el.querySelector(".immature-text"), {
        duration: 1,
        opacity: 0,
        ease: "power2.out",
      }, "+=0.5")

      // Emoji → slide from left + bounce
      .from(el.querySelector(".smile-emoji"), {
        duration: 0.9,
        opacity: 0,
        x: -80,
        rotation: -25,
        scale: 0.7,
        ease: "power3.out",
      }, "-=0.2")

      .to(el.querySelector(".smile-emoji"), {
        duration: 0.25,
        x: 8,
        rotation: 8,
        ease: "power2.out",
      })

      .to(el.querySelector(".smile-emoji"), {
        duration: 0.25,
        x: -4,
        rotation: -4,
        ease: "power2.out",
      })

      // Rotate smile
      .to(
        el.querySelector(".smile-emoji"),
        {
          duration: 0.5,
          rotation: 90
        },
        "+=1"
      )
    },
  };
})();