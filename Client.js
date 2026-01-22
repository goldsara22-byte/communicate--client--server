const templateClient = document.createElement("template");
templateClient.innerHTML = `
  
<h3 id="from"></h3>

<label for="to-input">to:</label>
<input id="to-input" name="to" required>

<label for="message-input">message:</label>
<input id="message-input" name="message" required>

<button>send</button>
<div id="new_message"></div>
`;

class Client extends HTMLElement {
    constructor() {
        super();
        let user_name = document.getElementById("user_name").value;
        let server = document.querySelector("my-server");

        let flag = false;
        for (let i = 0; i < Server.amount; i++) {
            if (server.arr[i].from.textContent === user_name) {
                flag = true;
                alert("This name already exists");
                clearInput();
                return;
            }
        }

        this.attachShadow({ mode: "open" });
        this.shadowRoot.appendChild(templateClient.content.cloneNode(true));

        this.from = this.shadowRoot.querySelector("#from");

        this.from.innerHTML = user_name;
        clearInput();
        this.to = this.shadowRoot.querySelector("#to-input");
        this.message = this.shadowRoot.querySelector("#message-input");
        this.sendBtn = this.shadowRoot.querySelector("button");
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.c = document.createElement("my-cable");
        document.body.appendChild(this.c);

        server.arr = this;
        Server.amount++;
    }
    sendMessage() {
        const from = this.from.textContent;
        const to = this.to.value;
        const message = this.message.value;

        if(from!==to){
        const p = new Package(from, to, message);
        this.c.packageInCable(p);

        this.to.value = "";
        this.message.value = "";
        }
        else 
        {
            this.to.value = "";
            this.message.value = "";
            alert("You are trying to send a message to yourself");
            return;
        }
    }

}
customElements.define("my-client", Client);
