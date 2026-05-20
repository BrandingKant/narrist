import Types "../types/blog";
import Common "../types/common";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";

module {
  public type Category = Types.Category;
  public type CategoryId = Common.CategoryId;

  public let defaultCategories : [{ name : Text; slug : Text; description : Text }] = [
    { name = "Tech"; slug = "tech"; description = "Technology news, reviews, and tutorials" },
    { name = "Lifestyle"; slug = "lifestyle"; description = "Wellness, fashion, and everyday living" },
    { name = "Finance"; slug = "finance"; description = "Personal finance, investing, and economics" },
    { name = "Health"; slug = "health"; description = "Health tips, fitness, and medical news" },
    { name = "Travel"; slug = "travel"; description = "Destinations, guides, and travel stories" },
    { name = "Food"; slug = "food"; description = "Recipes, restaurants, and culinary culture" },
    { name = "Entertainment"; slug = "entertainment"; description = "Movies, music, TV, and pop culture" },
    { name = "Sports"; slug = "sports"; description = "Sports news, analysis, and highlights" },
    { name = "Politics"; slug = "politics"; description = "Political news, analysis, and opinion" },
    { name = "Culture"; slug = "culture"; description = "Arts, literature, and social trends" },
    { name = "Education"; slug = "education"; description = "Learning, schools, and academic topics" },
    { name = "Business"; slug = "business"; description = "Business news, entrepreneurship, and management" },
  ];

  public func seedCategories(
    categories : List.List<Category>,
    slugIndex : Map.Map<Text, CategoryId>,
    nextIdRef : Nat,
  ) : Nat {
    var id = nextIdRef;
    for (cat in defaultCategories.values()) {
      if (not slugIndex.containsKey(cat.slug)) {
        let category : Category = {
          id;
          name = cat.name;
          slug = cat.slug;
          description = ?cat.description;
        };
        categories.add(category);
        slugIndex.add(cat.slug, id);
        id += 1;
      };
    };
    id;
  };

  public func createCategory(
    categories : List.List<Category>,
    slugIndex : Map.Map<Text, CategoryId>,
    nextId : Nat,
    name : Text,
    slug : Text,
    description : ?Text,
  ) : CategoryId {
    let category : Category = { id = nextId; name; slug; description };
    categories.add(category);
    slugIndex.add(slug, nextId);
    nextId;
  };

  public func listCategories(categories : List.List<Category>) : [Category] {
    categories.toArray();
  };

  public func getCategory(categories : List.List<Category>, id : CategoryId) : ?Category {
    categories.find(func(c : Category) : Bool { c.id == id });
  };
};
