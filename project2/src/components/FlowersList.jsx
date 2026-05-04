function FlowersList({arr=[],onDeleteItem=()=>{}, onUpdateItem=()=>{}, show=true}){

    if(!show) return <h2>Flowers List is hidden!!</h2>;

    return (
        <>
            <h1>Flowers List</h1>
            {arr.map((item, i)=>{
                const {id, name, count} = item;
                return (
                    <div key={id}>
                        <p>{name} - {count}</p>
                        <button onClick={(e)=>{onDeleteItem(item)}}>Delete</button>
                        <button onClick={(e)=>{onUpdateItem(item)}}>Update</button>
                    </div>
                )
            })}
        </>
    )
}
export default FlowersList
