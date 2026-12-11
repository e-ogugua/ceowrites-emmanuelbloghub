import test from 'node:test';
import assert from 'node:assert/strict';
import { blogView, contactInquiry, editorialMetadata, postPath, SITE_ORIGIN } from '../src/lib/editorial-routing.ts';

const posts = [
  {title:'Technology and poultry operations', excerpt:'Business tools for farms', content:'A case study', categories:['Technology','Business']},
  {title:'Leading with purpose', excerpt:'Faith in action', content:'Examples', categories:['Leadership','Faith']},
  {title:'Operations planning', excerpt:'Practical business tactics', content:'Workflow', categories:['Business']},
];
const categories = ['Technology','Business','Faith','Leadership'];

test('known query values retain contact preselection but every variant canonicalizes to /contact', () => {
  for (const inquiry of ['consulting','media-kit','advertising','newsletter','partnership']) {
    assert.equal(contactInquiry({inquiry}), inquiry);
    assert.equal(editorialMetadata('Contact', 'Contact description', '/contact').alternates.canonical, '/contact');
  }
  assert.equal(contactInquiry({service:'Consulting'}), 'consulting');
  assert.equal(contactInquiry({inquiry:'Other proposal', service:' Media Kit '}), 'media-kit');
  assert.equal(contactInquiry({inquiry:'not a known type'}), '');
});

test('category and search filter together and canonicalize to the editorial archive', () => {
  const view = blogView(posts, categories, {q:'tools', category:'business'});
  assert.equal(view.categoryFilter, 'Business');
  assert.deepEqual(view.paginatedPosts, [posts[0]]);
  assert.equal(view.canonical, '/blog');
});

test('legacy Business Strategy and real Leadership routes open the intended posts', () => {
  assert.deepEqual(blogView(posts, categories, {category:'Business Strategy'}).paginatedPosts, [posts[0], posts[2]]);
  assert.deepEqual(blogView(posts, categories, {category:'Leadership'}).paginatedPosts, [posts[1]]);
});

test('real unfiltered pagination keeps a separate canonical and invalid page requests are bounded', () => {
  const collection = Array.from({length:19}, () => posts[0]);
  assert.equal(blogView(collection,categories,{page:'2'}).canonical,'/blog?page=2');
  assert.equal(blogView(collection,categories,{page:'-1'}).page,1);
  assert.equal(blogView(collection,categories,{page:'1000'}).canonical,'/blog?page=3');
  assert.equal(blogView(collection,categories,{page:'2',q:'tools'}).canonical,'/blog');
});

test('sitemap and sharing helpers share the live site origin and escape article path segments', () => {
  assert.equal(SITE_ORIGIN, 'https://ceowrites-emmanuel-blog-hub.vercel.app');
  assert.equal(postPath('test article'), '/blog/test%20article');
  assert.equal(editorialMetadata('Articles','Archive','/blog').openGraph.url, '/blog');
});
