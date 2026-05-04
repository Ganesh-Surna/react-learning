function FruitsList({arr=[], onDeleteItem=()=>{}, onUpdateItem=()=>{}}){
     return (
        <> 
            <h1>Fruits List</h1>
            {arr.map((fruit, i)=>{
                const {id, name, count} = fruit;
                return (
                    <div key={id}>
                        <p>{name} - {count}</p>
                        <button onClick={(e)=>{onDeleteItem(fruit)}}>Delete</button>
                        <button onClick={(e)=>{onUpdateItem(fruit)}}>Update</button>
                    </div>
                )
            })}

        </>
     )
}

export default FruitsList;