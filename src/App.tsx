import "./App.css";
import { BASE_URL } from "./constants/api";
import UserCard from "./components/userCard";
import { useFetchData } from "./hooks/useFetchData";
import type { Tuser } from "./types/user";

function App() {
  const { isLoading, error, userData } = useFetchData<Tuser>(BASE_URL);

  return (
    <main className="w-full h-[100vh] grid place-items-center bg-gray-900">
      {isLoading && "...loading"}
      {!error && userData && <UserCard {...userData} />}

      {error && !isLoading && <p className="text-red">{error?.message}</p>}
    </main>
  );
}

export default App;
