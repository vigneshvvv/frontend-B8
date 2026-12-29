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
                            </tr>
                            `
                        ).join("");
                        document.getElementById("tableBody").innerHTML = row;
                    });
                console.log(result)
}


// fetchData()
fetchNew()