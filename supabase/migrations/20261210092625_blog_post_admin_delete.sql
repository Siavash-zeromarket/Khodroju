create or replace function public.delete_blog_post(post_slug text)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  target_post_id public.blog_posts.id%type;
begin
  if not exists (
    select 1
    from public.profiles as profile
    where profile.id = auth.uid()
      and profile.role::text in ('ADMIN', 'OWNER')
  ) then
    raise exception 'Only admins and owners can delete blog posts'
      using errcode = '42501';
  end if;

  select id
  into target_post_id
  from public.blog_posts
  where slug = post_slug
  for update;

  if target_post_id is null then
    raise exception 'Blog post not found'
      using errcode = 'P0002';
  end if;

  delete from public.blog_media
  where post_id = target_post_id;

  delete from public.blog_posts
  where id = target_post_id;
end;
$$;

revoke all on function public.delete_blog_post(text) from public, anon;
grant execute on function public.delete_blog_post(text) to authenticated;