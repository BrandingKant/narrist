import Types "../types/blog";
import Common "../types/common";
import CategoryLib "../lib/categories";
import List "mo:core/List";
import Map "mo:core/Map";

mixin (
  categories : List.List<Types.Category>,
  categorySlugIndex : Map.Map<Text, Common.CategoryId>,
  categoryState : Types.CategoryCounterState,
) {
  public shared func createCategory(
    name : Text,
    slug : Text,
    description : ?Text,
  ) : async Common.CategoryId {
    let id = CategoryLib.createCategory(
      categories,
      categorySlugIndex,
      categoryState.nextCategoryId,
      name,
      slug,
      description,
    );
    categoryState.nextCategoryId += 1;
    id;
  };

  public query func listCategories() : async [Types.Category] {
    CategoryLib.listCategories(categories);
  };

  public query func getCategory(id : Common.CategoryId) : async ?Types.Category {
    CategoryLib.getCategory(categories, id);
  };
};
