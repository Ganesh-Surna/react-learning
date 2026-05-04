import FruitsList from "./components/FruitsList";
import FlowersList  from "./components/FlowersList";

function App(){

    const fruits = [
        {id: 1, name: "Apple", count: 1},
        {id: 2, name: "Banana", count: 1},
        {id: 3, name: "Mango", count: 1},
    ]
    const flowers = [
        {id: 1, name: "Rose", count: 1},
        {id: 2, name: "Sunflower", count: 1},
        {id: 3, name: "Lilly", count: 1},
    ]

     function deleteFruitItem(fruit) {
            // ✅ We mostly use filter --> because for state updates, we need to create a new array & update the state using setState, not modify the original array
            const deletedFruits = fruits.filter((item,i)=>{
                if(item.id === fruit.id) {
                    return false
                } else {
                    return true
                }
            })
            console.log(deletedFruits)

            // ❌----->WAY1: IF let is used, then if we want to delete the item from the original fruits array, we can simply assign the deleted fruits array to the original fruits array
            // fruits=deletedFruits;
            // console.log(fruits)

            // ❌----->WAY2: IF const is used, then if we want to delete the item from the original fruits array, we can use findIndex method and splice method
            // const fruitIndex = fruits.findIndex((item, i)=>{
            //     return item.id === fruit.id
            // });
            // fruits.splice(fruitIndex, 1);
            // console.log(fruits)
     }
     function updateFruitItem(fruit) {
            // ✅ We mostly use map --> because for state updates, we need to create a new array & update the state using setState, not modify the original array
            const updatedFruits = fruits.map((item)=> {
                return item.id === fruit.id ? {id: item.id, name: item.name, count: item.count + 1} : {...item};
            })
            console.log(updatedFruits)

            // ❌ ----->WAY1: IF let is used, then if we want to update the original fruits array, we can simply assign the updated fruits array to the original fruits array
            // fruits=updatedFruits;
            // console.log(fruits)

            // ❌ ----->WAY2: IF const is used, then if we want to update the original fruits array, we need to use forEach loop
            // fruits.forEach((item)=> {
            //     if(item.id === fruit.id) {
            //         item.count = item.count + 1
            //     }
            // })
            // console.log(fruits)
      }

     function  deleteFlowerItem(flower) {
        const deletedFlowers = flowers.filter((item1,i)=>{
            if(item1.id === flower.id){
                return false
            } else {
                return true
            }
        })
        console.log(deletedFlowers)
     }
     function updateFlowerItem(flower) {
        const updatedFlowers = flowers.map ((item1)=> {
            if(item1.id === flower.id) {
                return {...item1, count: item1.count + 1}
            } else {
                return {...item1}
            }
        })
        console.log(updatedFlowers)
     }

     
    return (
        <>
            <FruitsList arr={fruits} onDeleteItem={deleteFruitItem} onUpdateItem={updateFruitItem} />
            <FlowersList arr={flowers} onDeleteItem={deleteFlowerItem} onUpdateItem={updateFlowerItem} />
        </>
    )
}

export default App;