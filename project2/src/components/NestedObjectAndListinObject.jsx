function NestedObjectAndListInObject() {

    let person = {
        name: "Ram",
        age: 20,
        address: {
            city: "Siddipet",
            village: "Veerannapet",
            pinCode: 506224,
        },
        hobbies: ["Playing cricket", "Reading books", "Watching movies"]
    }

    // const {name, age, address, hobbies} = person;

    return (
        <>
        <h1>name: {person.name}</h1>
        <p>age: {person.age}</p>
        <h2>Address:</h2>
        <p>city: {person.address.city}</p>
        <p>village: {person.address.village}</p>
        <p>pincode: {person.address.pinCode}</p>
        <h2>Hobbies:</h2>
        <div>
            {person.hobbies.map((item,i)=>{
                return (
                    <p>{item}</p>
                )
            })}
        </div>
        </>
    )
}

export default NestedObjectAndListInObject;