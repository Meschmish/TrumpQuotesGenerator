const button = document.querySelector("button");
const bubble = document.querySelector(".bubble");

async function fetchTrumpSays() {
    try {
        const response = await fetch("https://api.whatdoestrumpthink.com/api/v1/quotes/random", {
            headers: {
                'Accept': 'application/hal+json'
            }
        });

        const data = await response.json();
        
        bubble.innerText = data.message;
    }

    catch (error) {
        console.log(error);
    }
}


button.addEventListener("click", fetchTrumpSays);