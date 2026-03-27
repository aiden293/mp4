"use client";

import styled from "styled-components";
import { ArtRecord } from "@/app/interfaces/art";

const Card = styled.div`
  display: flex;
  flex-direction: column;
  width: 260px;
  border: 1px solid black;
  border-radius: 10px;
  overflow: hidden;
  background-color: white;
`;

const StyledImage = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
`;

const Placeholder = styled.div`
  width: 100%;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #eeeeee;
  font-size: 0.95rem;
`;

const Content = styled.div`
  padding: 1rem;
`;

const Title = styled.h2`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

const Text = styled.p`
  margin: 0.3rem 0;
`;

type ArtCardProps = {
  art: ArtRecord;
};

export default function ArtCard({ art }: ArtCardProps) {
  const artist =
    art.people && art.people.length > 0 ? art.people[0].name : "Unknown artist";

  return (
    <Card>
      {art.primaryimageurl ? (
        <StyledImage src={art.primaryimageurl} alt={art.title} />
      ) : (
        <Placeholder>No image available</Placeholder>
      )}

      <Content>
        <Title>{art.title || "Untitled"}</Title>
        <Text><strong>Artist:</strong> {artist}</Text>
        <Text><strong>Date:</strong> {art.dated || "Unknown"}</Text>
        <Text><strong>Culture:</strong> {art.culture || "Unknown"}</Text>
      </Content>
    </Card>
  );
}