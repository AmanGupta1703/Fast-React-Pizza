const BASE_URL = "https://react-fast-pizza-api.jonas.io/api";

export async function getMenu() {
  try {
    const res = await fetch(`${BASE_URL}/menu`);

    if (!res.ok) {
      throw new Error("Failed to fetch menu from API");
    }

    const { data } = await res.json();

    return data;
  } catch (error) {
    console.log("apiRestaurant :: getMenu :: error ::", error);
  }
}

export async function getOrder(orderId) {
  try {
    const res = await fetch(`${BASE_URL}/order/${orderId}`);

    if (!res.ok) {
      throw new Error("Failed to fetch order from API");
    }

    const { data } = await res.json();

    return data;
  } catch (error) {
    console.log("apiRestaurant :: getOrder :: error", error);
  }
}

export async function createOrder(newOrder) {
  try {
    const res = await fetch(`${BASE_URL}/order`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(newOrder),
    });

    if (!res.ok) {
      throw new Error("Failed to create new order");
    }

    const { data } = await res.json();
    return data;
  } catch (error) {
    console.log("apiRestaurant :: createOrder :: error", error);
  }
}

export async function updateOrder(orderId, data) {
  try {
    const res = await fetch(`${BASE_URL}/order/${orderId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Failed to update order");
    }
  } catch (error) {
    console.log("apiRestaurant :: updateOrder :: error", error);
  }
}
