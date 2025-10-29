const jokeContent = document.getElementById('content');
const btn = document.getElementById('btn');

const generateJoke = () => {
    // console.log('123'); just to test if button is working

    // let's make a request using XHR Object to fetch the jokes api
    const xhr = new XMLHttpRequest();

    // open the request
    xhr.open('GET', 'https://api.chucknorris.io/jokes/random');

    // create event for state change. we can also use a nested if statement.
    xhr.onreadystatechange = function () {
        if (this.readyState === 4) {
            if (this.status === 200) {
                const data = JSON.parse(this.responseText);
                // console.log(data); to see the data fetched
                // console.log(data.value); to see the joke only
    
                // output the joke to the browser
                jokeContent.innerHTML = ''; // to clear the previous joke
                const p = document.createElement('p');
                p.appendChild(document.createTextNode(data.value));
                jokeContent.appendChild(p);
            } else {
                jokeContent.innerHTML = 'Oops! Something went wrong (Not funny...)';
            }
        }
    }

    // send the request
    xhr.send();
}

btn.addEventListener('click', generateJoke);

// generate a joke on initial page load
document.addEventListener('DOMContentLoaded', generateJoke);