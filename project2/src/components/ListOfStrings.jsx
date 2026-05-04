function ListOfStrings(){

    const arr = ["Apples", "Bananas", "Oranges"]

    return (
        <div>
            {arr.map((item,i)=>{
                return (
                    <div key={i}>
                        <h1>Item {i+1}</h1>
                        <p>{item}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default ListOfStrings;