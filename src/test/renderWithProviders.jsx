import { render } from '@testing-library/react';
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { MemoryRouter } from 'react-router';
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint';

export function crearApolloClientPrueba() {
  return new ApolloClient({
    link: new HttpLink({
      uri: GRAPHQL_ENDPOINT,
      fetch: (uri, options = {}) => {
        const opcionesLimpias = { ...options };
        delete opcionesLimpias.signal;
        return fetch(uri, opcionesLimpias);
      },
    }),
    cache: new InMemoryCache(),
  });
}

export function renderWithProviders(ui, { initialEntries = ['/'] } = {}) {
  const client = crearApolloClientPrueba();
  return render(
    <ApolloProvider client={client}>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </ApolloProvider>
  );
}
