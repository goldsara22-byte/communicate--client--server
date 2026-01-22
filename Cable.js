

const templateCable = document.createElement("template");
templateCable.innerHTML = `
  <style>
    .cable {
      width: 200px;
      height: 4px;
      background-color: #555;
      position: relative;
      margin: 10px 0;
    }

    .packet {
      width: 20px;
      height: 20px;
      background-color: orange;
      border-radius: 50%;
      position: absolute;
      top: -8px;
      left: 0;
      transition: left 1s linear;
      display: none; 
    }
  </style>

  <div class="cable">
    <div class="packet"></div>
  </div>
`;

class Cable extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(templateCable.content.cloneNode(true));
    this.array = [];
 
  }

  packageInCable(p) {

    if (!this.array.includes(p)) {
      this.array.push(p);
    }

    let packet = this.shadowRoot.querySelector(".packet");
    packet.style.display = "block";
    packet.style.left = "0px";

    if (this.array.length === 1) {
      setTimeout(() =>{
      console.log("im in");
      setTimeout(() => {
        packet.style.transition = "left 1s linear";
        packet.style.left = "180px";
      }, 0);

      setTimeout(() => {
        packet.style.display = "none";

        let server = document.querySelector("my-server");
        server.choose_user(p);
      }, 1000);

      this.array.shift()
    }, 1000);
    }
    else {
      console.log("im waiting");
      setTimeout(() => this.packageInCable(p), 1000); // ממתין וחוזר לבדוק שוב
    }
  }


  send_to_user(p, currentClient) {

    if (!this.array.includes(p)) {
      this.array.push(p);
    }

    let packet = this.shadowRoot.querySelector(".packet");
    packet.style.left = "180px";
    packet.style.display = "block";

    if (this.array.length === 1) {
      setTimeout(() =>{
      console.log("im in");

      setTimeout(() => {
        packet.style.transition = "left 1s linear";
        packet.style.left = "0px";
      }, 20);

      setTimeout(() => {
        packet.style.display = "none";
        let new_message = currentClient.shadowRoot.getElementById("new_message");
        let the_sender = document.createElement("h4");
        the_sender.innerText = p.from;
        let the_message = document.createElement("p");
        the_message.innerText = p.message;
        new_message.appendChild(the_sender);
        new_message.appendChild(the_message);
      }, 1020);

      this.array.shift()
    }, 1000);
    } else {
      console.log("im waiting");
      setTimeout(() => this.send_to_user(p, currentClient), 1000); // ממתין וחוזר לבדוק שוב
    }
  }
}





customElements.define("my-cable", Cable);
