import { connect, createCustomersPallet, type CereApi } from '@cere-ddc-sdk/blockchain';

const OWNER = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY';
const ALICE = '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty';
const BOB = '5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y';

const grant = (delegate: string, type: string) => ({ delegate, proxy_type: { type, value: undefined }, delay: 0 });

const createCustomers = (getValue: (accountId: string) => Promise<unknown>) =>
  createCustomersPallet({ query: { Proxy: { Proxies: { getValue } } } } as unknown as CereApi);

describe('papi customers — delegates (unit, offline)', () => {
  it('returns the proxies that may act for the account on DDC', async () => {
    const requested: string[] = [];
    const customers = createCustomers(async (accountId) => {
      requested.push(accountId);

      return [[grant(ALICE, 'Any'), grant(BOB, 'NonTransfer')], 0n];
    });

    await expect(customers.getDelegates(OWNER)).resolves.toEqual([ALICE, BOB]);
    expect(requested).toEqual([OWNER]);
  });

  it('leaves out proxies limited to other pallets', async () => {
    const customers = createCustomers(async () => [[grant(ALICE, 'Staking'), grant(BOB, 'Governance')], 0n]);

    await expect(customers.getDelegates(OWNER)).resolves.toEqual([]);
  });

  it('lists an account with several grants once', async () => {
    const customers = createCustomers(async () => [
      [grant(ALICE, 'Staking'), grant(ALICE, 'Any'), grant(ALICE, 'NonTransfer')],
      0n,
    ]);

    await expect(customers.getDelegates(OWNER)).resolves.toEqual([ALICE]);
  });

  it('reports a failed read instead of answering that there are no delegates', async () => {
    const customers = createCustomers(async () => {
      throw new Error('RPC down');
    });

    await expect(customers.getDelegates(OWNER)).rejects.toThrow('RPC down');
  });
});

const describeChain = process.env.CERE_CHAIN_TESTS ? describe : describe.skip;

describeChain('papi customers — delegates (live)', () => {
  it.each(['devnet', 'testnet', 'mainnet'] as const)('reads delegates on %s', async (network) => {
    const client = connect({ network });

    try {
      const entries = await client.api.query.Proxy.Proxies.getEntries();
      const [example] = entries.flatMap(({ keyArgs: [owner], value: [grants] }) =>
        grants.filter(({ proxy_type }) => proxy_type.type === 'Any').map(({ delegate }) => ({ owner, delegate })),
      );

      if (!example) {
        throw new Error(`No account on ${network} has a proxy of type Any to test with`);
      }

      await expect(client.customers.getDelegates(example.owner)).resolves.toContain(example.delegate);
      await expect(client.customers.getDelegates(example.delegate)).resolves.toEqual(expect.any(Array));
    } finally {
      client.disconnect();
    }
  });
});
