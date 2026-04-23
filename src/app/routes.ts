import { CATEGORY_CONFIG } from "./pages/CategoryPage";

export const CATEGORY_ROUTE_KEYS = Object.keys(CATEGORY_CONFIG);

export const HOME_ROUTE = "/";

export const CATEGORY_ROUTES = CATEGORY_ROUTE_KEYS.map((key) => ({
	key,
	path: `/category/${key}`,
}));
