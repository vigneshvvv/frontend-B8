async function fetchData(){
   let result= await fetch("https://dummyjson.com/users");  
   let output = await result.json()
   console.log(output)
   
   let resultN = await output.users;
   console.log(resultN)
}

function fetchNew(){
    const result = fetch("https://dummyjson.com/users")
                    .then((e) => e.json())
                    .then((d) => {
                        data = d.users;

                        const row = d.users.map(user =>
                            `<tr>
                                <td>${user.id}</td>
                                <td>${user.firstName}</td>
                                <td>${user.lastName}</td>
                                <td>${user.phone}</td>
                                <td>${user.email}</td>
                                <td><button type="button" class = "btn btn-primary" onclick='openPopup(${JSON.stringify(user)})'>Edit</button></td>
                            </tr>
                            `
                        ).join("");
                        document.getElementById("tableBody").innerHTML = row;
                    });
                console.log(result)
}


function openPopup(user){
    document.getElementById("firstName").value = user.firstName
    document.getElementById("lastName").value = user.lastName
    document.getElementById("email").value = user.email
    document.getElementById("phone").value = user.phone
    let popup = new bootstrap.Modal(document.getElementById("popupModel"));
    popup.show();


}

document.getElementById("submit").addEventListener("submit", 
    function(event){
        event.preventDefault();
        let formData = new FormData(event.target)
        let data = Object.fromEntries(formData.entries())
        console.log(data)
    }

)

// fetchData()
fetchNew()
