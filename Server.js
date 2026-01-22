

const templateServer = document.createElement("template");
templateServer.innerHTML = `
  <div>Server</div>
`;

class Server extends HTMLElement {
    static amount = 0;
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.appendChild(templateServer.content.cloneNode(true));
        this._arr = [];
    }
    get arr() {
        return this._arr;
    }
    set arr(client) {
        this._arr.push(client);
    }
    choose_user(p) {
        let flag = false;
        for (let i = 0; i < Server.amount; i++) {
            if (this._arr[i].from.textContent === p.to) {
                flag = true;
                this._arr[i].c.send_to_user(p,this._arr[i]);
                
            }

        }
        if (flag === false)
            alert("There is no user with this name");
    }
}

customElements.define("my-server", Server);

