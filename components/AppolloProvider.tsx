"use client";
import client from "@/graphql/appolloClient";
import { ApolloProvider } from "@apollo/client";
import React from "react";

interface ApolloProviderWrapperProps {
  children: React.ReactNode;
}

const ApolloProviderWrapper = ({ children }: ApolloProviderWrapperProps) => {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export default ApolloProviderWrapper;
