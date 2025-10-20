import { NextResponse } from "next/server";

const res = {
  message: "Hello  from API",
};

const postRes = (name) => {
    return {message: `Hello, ${name}, from API`}
  };

export async function GET () {
  return NextResponse.json(res);
}

export async function POST(req) {
  const data = await req.json();
  const { name } = data;
  return NextResponse.json(postRes(name))
}
