function getLoginData(event){
    event.preventDefault()
    // let emailAddress = document.getElementById("email").value
    // let passwordN = document.getElementById("password").value
    // console.log(emailAddress, passwordN)
    console.log(event)

    const formData = new FormData(event.target)
    const result = Object.fromEntries(formData.entries());
    console.log(result)

    fetch("http:localhost:8080/login", {
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body:
            JSON.stringify(result)
    })

}