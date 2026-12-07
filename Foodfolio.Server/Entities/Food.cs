using System.Text.Json.Serialization;

namespace Foodfolio.Server.Entities
{
    public class Food
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string? BrandName { get; set; }
        public string? ImageUrl { get; set; }
        public string? Category { get; set; }

        public decimal Calories { get; set; }
        public decimal Protein { get; set; }
        public decimal Carbohydrates { get; set; }
        public decimal Fat { get; set; }

        public decimal ReferenceAmount { get; set; }
        public string ReferenceUnit { get; set; } = "g";
        public ICollection<Unit> Units { get; set; } = new List<Unit>();

        [JsonIgnore]
        public ICollection<RecipeIngredient> RecipeIngredients { get; set; }
            = new List<RecipeIngredient>();
    }
}
