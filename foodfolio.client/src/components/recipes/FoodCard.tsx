import "./RecipeCard.css";
import type { Food } from "../../types/food";

export default function FoodCard({ food }: { food: Food }) {
  function handleDragStart(event: React.DragEvent<HTMLDivElement>) {
    event.dataTransfer.setData("application/json", JSON.stringify({ type: "food", food }));
  }
  return <div className="recipe-card" draggable onDragStart={handleDragStart}>
    {food.imageUrl && <img src={food.imageUrl} alt="" />}
    <div className="recipe-card-information">
      <div className="recipe-card-header"><span className="recipe-card-title">{food.name}</span><span className="recipe-card-calories">{Math.round(food.calories)} kcal / {food.referenceAmount} {food.referenceUnit}</span></div>
      <div className="macro-overview"><div className="macro"><span className="macro-value">{food.protein} g</span><span className="macro-title">Protein</span></div><div className="macro"><span className="macro-value">{food.carbohydrates} g</span><span className="macro-title">Kohlenhydrate</span></div><div className="macro"><span className="macro-value">{food.fat} g</span><span className="macro-title">Fett</span></div></div>
    </div>
  </div>;
}
