import { test, expect, APIRequestContext } from "@playwright/test";

const API_BASE_URL = process.env.API_BASE_URL ?? "https://conduit-api.bondaracademy.com/api";
const USER_EMAIL = process.env.API_USER_EMAIL ?? "faruk@gmail.com";
const USER_PASSWORD = process.env.API_USER_PASSWORD ?? "12345678";

type ArticleInput = {
  title: string;
  description: string;
  body: string;
  tagList?: string[];
};

async function login(request: APIRequestContext): Promise<string> {
  const response = await request.post(`${API_BASE_URL}/users/login`, {
    data: {
      user: {
        email: USER_EMAIL,
        password: USER_PASSWORD,
      },
    },
  });

  expect(response.status(), "login status").toBe(200);
  const data = await response.json();
  expect(data?.user?.token, "login token").toBeTruthy();
  return `Token ${data.user.token}`;
}

async function createArticle(request: APIRequestContext, token: string, article: ArticleInput) {
  const response = await request.post(`${API_BASE_URL}/articles`, {
    data: { article },
    headers: { Authorization: token },
  });

  expect(response.status(), "create article status").toBe(201);
  const data = await response.json();
  expect(data?.article?.slug, "created article slug").toBeTruthy();
  return data.article;
}

async function updateArticle(
  request: APIRequestContext,
  token: string,
  slug: string,
  article: Partial<ArticleInput>,
) {
  const response = await request.put(`${API_BASE_URL}/articles/${slug}`, {
    data: { article },
    headers: { Authorization: token },
  });

  expect(response.status(), "update article status").toBe(200);
  const data = await response.json();
  expect(data?.article?.slug, "updated article slug").toBeTruthy();
  return data.article;
}

async function getArticle(request: APIRequestContext, token: string, slug: string) {
  const response = await request.get(`${API_BASE_URL}/articles/${slug}`, {
    headers: { Authorization: token },
  });

  expect(response.status(), "get article status").toBe(200);
  return response.json();
}

async function deleteArticle(request: APIRequestContext, token: string, slug: string) {
  const response = await request.delete(`${API_BASE_URL}/articles/${slug}`, {
    headers: { Authorization: token },
  });

  expect(response.status(), "delete article status").toBe(204);
}

const uniqueTitle = (prefix: string) => `${prefix} ${Date.now()}-${Math.round(Math.random() * 1000)}`;

let authToken: string;

test.beforeAll(async ({ request }) => {
  authToken = await login(request);
});

test("returns tags with sane bounds", async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/tags`);
  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(Array.isArray(data?.tags)).toBe(true);
  expect(data.tags.length).toBeGreaterThan(0);
  expect(data.tags.length).toBeLessThanOrEqual(50);
});

test("lists articles within requested limit", async ({ request }) => {
  const limit = 5;
  const response = await request.get(`${API_BASE_URL}/articles?limit=${limit}&offset=0`);
  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(Array.isArray(data?.articles)).toBe(true);
  expect(data.articles.length).toBeLessThanOrEqual(limit);
  expect(typeof data.articlesCount).toBe("number");

  if (data.articles.length > 0) {
    const first = data.articles[0];
    expect(first.slug).toBeTruthy();
    expect(first.title).toBeTruthy();
  }
});

test("creates, reads, and deletes an article", async ({ request }) => {
  const title = uniqueTitle("Create article");
  const created = await createArticle(request, authToken, {
    title,
    description: "API-created article for verification",
    body: "Body content created by Playwright API test",
    tagList: ["api", "playwright"],
  });

  const fetched = await getArticle(request, authToken, created.slug);
  expect(fetched.article.title).toBe(title);
  expect(fetched.article.body).toContain("Playwright API test");

  await deleteArticle(request, authToken, created.slug);
});

test("creates, updates, reads, and deletes an article", async ({ request }) => {
  const originalTitle = uniqueTitle("Create + update");
  const created = await createArticle(request, authToken, {
    title: originalTitle,
    description: "Will be updated",
    body: "Original body",
    tagList: ["api", "update"],
  });

  const updatedTitle = uniqueTitle("Updated title");
  const updated = await updateArticle(request, authToken, created.slug, {
    title: updatedTitle,
    description: "Updated description",
    body: "Updated body content",
    tagList: ["api", "updated"],
  });

  expect(updated.title).toBe(updatedTitle);

  const fetched = await getArticle(request, authToken, updated.slug);
  expect(fetched.article.title).toBe(updatedTitle);
  expect(fetched.article.description).toBe("Updated description");

  await deleteArticle(request, authToken, updated.slug);
});
