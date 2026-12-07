import "./MealTypeCard.css"
import type { Recipe } from "../../types/recipe"
import type { Food } from "../../types/food"
import type { MealPlanItem } from "../../types/MealPlan"
import { useState } from "react";

type MealTypeCardProps = {
    imgSrc: string;
    title: string;
    items: MealPlanItem[];
    onRecipeDrop: (recipe: Recipe) => void;
    onFoodDrop: (food: Food) => void;
    onRemoveItem: (item: MealPlanItem) => void;
    onEditItem: (item: MealPlanItem) => void;
    onAddFood: () => void;
}

function MealTypeCard({
    imgSrc,
    title,
    items,
    onRecipeDrop,
    onRemoveItem, onEditItem, onAddFood, onFoodDrop
}: MealTypeCardProps) {
    const [isDragOver, setIsDragOver] = useState(false);

    function handleDragOver(event: React.DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setIsDragOver(true);
    }

    function handleDragLeave() {
    setIsDragOver(false);
    }

    function handleDrop(event: React.DragEvent<HTMLDivElement>) {
        event.preventDefault();

        const data = JSON.parse(event.dataTransfer.getData("application/json"));
        if (data.type === "food") onFoodDrop(data.food as Food);
        else onRecipeDrop(data as Recipe);
        setIsDragOver(false);
    }

    return (
        <div className="meal-type-card">
            <div className="meal-desc">
                <img src={imgSrc} />
                <span>{title}</span>
            </div>

            <div className="meal-recipes">
    {items.map(item => (
        <div className="meal-recipe" key={item.id}>
            {item.imageUrl && <img src={item.imageUrl} alt="" />}

            <div className="meal-recipe-info">
                <span className="meal-recipe-name">
                    {item.name}
                </span>

                <span className="meal-recipe-amount">
                    {item.entryType === "recipe" ? String(item.portions) + (item.portions === 1 ? " Portion" : " Portionen") : String(item.quantity) + " " + (item.unitName ?? "")}
                </span>
            </div>

                <button className="meal-recipe-remove"
                    type="button"
                    onClick={() => onRemoveItem(item)}
                >
                    ×
                </button>
                <button className="meal-recipe-edit" type="button" onClick={() => onEditItem(item)}>Bearbeiten</button>
            </div>
                ))}

                <div
                    className={`recipe-placeholder ${isDragOver ? "drag-over" : ""}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <span>＋ Hier Rezept oder Lebensmittel ablegen</span>
                </div>
                <button type="button" onClick={onAddFood}>+ Lebensmittel</button>
            </div>
        </div>
    )
}

export default MealTypeCard;
