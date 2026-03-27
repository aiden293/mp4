"use client";

import styled from "styled-components";
import { useState } from "react";
import Link from "next/link";

const Wrapper = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  background-color: #f8f3ea;
`;

const Title = styled.h1`
  font-size: 2rem;
  text-align: center;
`;

const Description = styled.p`
  text-align: center;
  max-width: 600px;
`;

const StyledInput = styled.input`
  padding: 0.8rem;
  width: 280px;
  font-size: 1rem;
`;

const StyledLink = styled(Link)`
  padding: 0.8rem 1.2rem;
  border: 1px solid black;
  text-decoration: none;
  color: black;
  background-color: white;
`;

export default function Home() {
  const [query, setQuery] = useState("");

  const cleanedQuery = query.trim();

  return (
    <Wrapper>
      <Title>Harvard Art Search</Title>
      <Description>
        Search for artworks from the Harvard Art Museums collection.
        Try words like Monet, portrait, Japan, landscape, or gold.
      </Description>

      <StyledInput
        type="text"
        value={query}
        placeholder="Enter a search term"
        onChange={(e) => setQuery(e.target.value)}
      />

      <StyledLink href={`/${encodeURIComponent(cleanedQuery || "portrait")}`}>
        Search Art
      </StyledLink>
    </Wrapper>
  );
}
