function getUsers() {

let container = document.querySelector(".card-container");

    // If container doesn't exist → create once
    if (!container) {
        container = document.createElement("div");
        container.classList = "card-container";
        document.body.appendChild(container);
    }

    // Clear old cards
    container.innerHTML = "";

    fetch("https://randomuser.me/api/?results=3")
    .then((rawdata) => {
        return rawdata.json();
    })

    .then((data)=>{

        
        
        // // create main container
        // const container = document.createElement("div");
        // container.classList = "card-container";
        // document.body.appendChild(container)

           

        data.results.forEach((user) => {
            
            // console.log(user); //It's been used for checking puposes :)
            // create card
            const card = document.createElement("div");
            card.classList = "card";

            // create image
            const img = document.createElement("img");
            img.src = user.picture.large; 
            img.alt = "profile";

            // create content div
            const content = document.createElement("div");
            content.classList = "card-content";

            // name
            const name = document.createElement("h1");
            name.textContent = user.name.first;

            // email
            const email = document.createElement("p");
            email.textContent = user.email;

            // status
            const status = document.createElement("span");
            status.classList = "status";
            status.textContent = "Active";

            // append elements
            content.appendChild(name);
            content.appendChild(email);
            content.appendChild(status);

            card.appendChild(img);
            card.appendChild(content);

            // Single Container contains all the card
            container.appendChild(card);

            
       });
            
    })
    .catch((err)=>{
        console.log(err);
    })
};

getUsers();

let btn = document.createElement("div");
            btn.className = "button";
            let button = document.createElement("button");
            button.className = "refreshBtn";
            button.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" 
                    width="20" height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    stroke-width="2">
                <path d="M23 4v6h-6"></path>
                <path d="M1 20v-6h6"></path>
                <path d="M3.51 9a9 9 0 0114.13-3.36L23 10"></path>
                <path d="M20.49 15a9 9 0 01-14.13 3.36L1 14"></path>
                </svg>
                Refresh
                `;


            button.addEventListener("click",getUsers);

            btn.appendChild(button);
            document.body.appendChild(btn);

