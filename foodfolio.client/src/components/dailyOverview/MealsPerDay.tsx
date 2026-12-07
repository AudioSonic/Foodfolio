import "./MealsPerDay.css"
import MealTypeCard from "./MealTypeCard"
import IconBreakfast from "../../assets/icons/icon_breakfast.svg"
import IconSnack from "../../assets/icons/icon_orange.svg"
import IconLunch from "../../assets/icons/icon_lunch.svg"
import IconDinner from "../../assets/icons/icon_dinner.svg"
import type { Recipe } from "../../types/recipe"
import type { Food } from "../../types/food"
import type { MealPlanItem, MealType } from "../../types/MealPlan";

type MealsPerDayProps = {
    dailyPlan: MealPlanItem[];
    onRecipeDrop: (recipe: Recipe, mealType: MealType) => void;
    onFoodDrop: (food: Food, mealType: MealType) => void;
    onRemoveItem: (item: MealPlanItem) => void;
    onEditItem: (item: MealPlanItem) => void;
    onAddFood: (mealType: MealType) => void;
}

function MealsPerDay({ dailyPlan, onRecipeDrop, onFoodDrop, onRemoveItem, onEditItem, onAddFood }: MealsPerDayProps) {

return (
    <section id="meals-per-day">

        <MealTypeCard
            title="Frühstück"
            imgSrc={IconBreakfast}
            items={dailyPlan.filter(item => item.mealType === "breakfast")}
            onRecipeDrop={(recipe) => onRecipeDrop(recipe, "breakfast")}
            onFoodDrop={(food) => onFoodDrop(food, "breakfast")}
            onRemoveItem={onRemoveItem}
            onEditItem={onEditItem}
            onAddFood={() => onAddFood("breakfast")}
        />

        <MealTypeCard
            title="Snack 1"
            imgSrc={IconSnack}
            items={dailyPlan.filter(item => item.mealType === "snack1")}
            onRecipeDrop={(recipe) => onRecipeDrop(recipe, "snack1")}
            onFoodDrop={(food) => onFoodDrop(food, "snack1")}
            onRemoveItem={onRemoveItem}
            onEditItem={onEditItem}
            onAddFood={() => onAddFood("snack1")}
        />

        <MealTypeCard
            title="Mittagessen"
            imgSrc={IconLunch}
            items={dailyPlan.filter(item => item.mealType === "lunch")}
            onRecipeDrop={(recipe) => onRecipeDrop(recipe, "lunch")}
            onFoodDrop={(food) => onFoodDrop(food, "lunch")}
            onRemoveItem={onRemoveItem}
            onEditItem={onEditItem}
            onAddFood={() => onAddFood("lunch")}
        />

        <MealTypeCard
            title="Snack 2"
            imgSrc={IconSnack}
            items={dailyPlan.filter(item => item.mealType === "snack2")}
            onRecipeDrop={(recipe) => onRecipeDrop(recipe, "snack2")}
            onFoodDrop={(food) => onFoodDrop(food, "snack2")}
            onRemoveItem={onRemoveItem}
            onEditItem={onEditItem}
            onAddFood={() => onAddFood("snack2")}
        />

        <MealTypeCard
            title="Abendessen"
            imgSrc={IconDinner}
            items={dailyPlan.filter(item => item.mealType === "dinner")}
            onRecipeDrop={(recipe) => onRecipeDrop(recipe, "dinner")}
            onFoodDrop={(food) => onFoodDrop(food, "dinner")}
            onRemoveItem={onRemoveItem}
            onEditItem={onEditItem}
            onAddFood={() => onAddFood("dinner")}
        />

    </section>
    );
}

export default MealsPerDay;
