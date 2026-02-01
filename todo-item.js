const template = document.createElement("template");
template.innerHTML = `
  <li>
    <span class="title"></span>

    <label>
      WIP <input type="checkbox" class="wip" />
    </label>

    <label>
      DONE <input type="checkbox" class="done" />
    </label>

    <div class="delete">✕</div>
  </li>
  <style>
    ul {
      padding: 0;
    }

    li {
      list-style: none;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px;
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    li.completed {
      filter: grayscale(1);
      opacity: 0.6;
    }

    li.completed .title {
      text-decoration: line-through;
    }

    .title {
      flex: 1 1 0;
      word-break: break-all;
      white-space: normal;
      overflow-wrap: break-word;
    }
    li {
      width: 100%;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px;
      box-sizing: border-box;
    }
    div {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      border: 1px solid black;
      height: 16px;
      width: 16px;
      cursor: pointer;
    }
  </style>
`;

class TodoItem extends HTMLElement {
  set todo(value) {
    this._todo = value;
  }

  connectedCallback() {
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    this.shadowRoot.querySelector(".wip")
      .addEventListener("change", () => this.emitChange());

    this.shadowRoot.querySelector(".done")
      .addEventListener("change", () => this.emitChange());

    this.shadowRoot.querySelector(".delete")
      .addEventListener("click", () =>
        this.dispatchEvent(new Event("delete"))
      );
    if (this._todo) {
      this.render();
    }
  }

  emitChange() {
    this.dispatchEvent(new CustomEvent("change", {
      detail: {
        wip: this.shadowRoot.querySelector(".wip").checked,
        done: this.shadowRoot.querySelector(".done").checked
      }
    }));
  }

  render() {
    if (!this.shadowRoot) return;
    const { title, wip, done, completed } = this._todo;
    const titleSpan = this.shadowRoot.querySelector(".title");
    if (!titleSpan) return;
    titleSpan.textContent = title || '';
    this.shadowRoot.querySelector(".wip").checked = !!wip;
    this.shadowRoot.querySelector(".done").checked = !!done;
    const li = this.shadowRoot.querySelector("li");
    if (li) li.classList.toggle("completed", completed);
  }
}

customElements.define("todo-item", TodoItem);

