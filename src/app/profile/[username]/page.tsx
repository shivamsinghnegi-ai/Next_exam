
"use client";
import React from "react";


interface ProfilePageProps {
  params: {
    username: string;
  };
}

export default function ProfilePage({ params }: ProfilePageProps) {
  return (
    <div>
      <h1>Profile Page: {params.username}</h1>
    </div>
  );
}