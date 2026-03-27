"use client";

import { useParams } from "next/navigation";
import useSWR from "swr";
import styled from "styled-components";
import ArtCard from "../components/artCard";
import { ArtApiResponse } from "@/app/interfaces/art";

const Wrapper = styled.main`
  min-height: 100vh;
  padding: 2rem;
  background-color: #f8f3ea;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  text-align: center;
  margin-bottom: 2rem;
`;

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  justify-content: center;
`;

const Message = styled.p`
  text-align: center;
  font-size: 1.1rem;
`;

const BackLink = styled.a`
  display: block;
  text-align: center;
  margin-bottom: 1.5rem;
  color: black;
`;

const fetcher = async (url: string) => {
  const res = await fetch(url);
  return res.json();
};

export default function QueryPage() {
  const params = useParams();
  const rawQuery = Array.isArray(params.query) ? params.query[0] : params.query;
  const query = rawQuery || "portrait";

  const { data, error } = useSWR<ArtApiResponse>(
    `/api/getArt?query=${encodeURIComponent(query)}`,
    fetcher
  );

  if (error) return <Message>Failed to load artwork data.</Message>;
  if (!data) return <Message>Loading...</Message>;
  if (data.error) return <Message>{data.error}</Message>;

  const records = data.records || [];

  return (
    <Wrapper>
      <BackLink href="/">← Back to search</BackLink>
      <Title>Search Results</Title>
      <Subtitle>Query: {query}</Subtitle>

      {records.length === 0 ? (
        <Message>No results found.</Message>
      ) : (
        <Grid>
          {records.map((art) => (
            <ArtCard key={art.id} art={art} />
          ))}
        </Grid>
      )}
    </Wrapper>
  );
}