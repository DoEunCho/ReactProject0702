import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function FruitList() {
  const [fruits, setFruits] = useState(() => 
    ['사과', '바나나', '오렌지'].map(item => ({
        id: uuidv4(),
        value: item,
    })));
  
  const handleFruitAdd = () => {
    setFruits((fruits) => [...fruits, { id: uuidv4(), value: "포도" }]);
  };

  const handleDelete = (id: string) => {
    setFruits((fruits) => fruits.filter(fruit => fruit.id !== id));
  };

  const isGrapeAdd = fruits.some((fruit) => fruit.value === "포도");

  return (
    <>
      <h1>FruitList</h1>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.id}>{fruit.value}
            <button onClick={()=> handleDelete(fruit.id)}>삭제</button>
          </li>
        ))}
      </ul>
      <button onClick={handleFruitAdd} disabled={isGrapeAdd}> 과일 추가 </button>
    </>
  );
}
