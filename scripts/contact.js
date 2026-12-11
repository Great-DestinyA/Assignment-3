// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <pThank you for your message" > element that reads "in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

const submitButton = document.querySelector("#submit-button");
const contactPage = document.querySelector("#contact-page");

submitButton.addEventListener("click", function (event) {
  
    event.preventDefault();

    contactPage.innerHTML = "<p>Thank you for your message</p>";
    contactPage.querySelector("p").style.fontSize = "24px";
});