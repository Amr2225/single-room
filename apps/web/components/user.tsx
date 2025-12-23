"use client";
import { api } from "../apiService/api";
import { useSuspenseQuery } from "@tanstack/react-query";

export default function User() {
  const query = useSuspenseQuery({
    queryKey: ["users"],
    queryFn: api.getUsers,
  });

  return (
    <div>
      {query.data?.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
