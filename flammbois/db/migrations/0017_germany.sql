-- Flammbois: open the Germany market (de) and the German language.
alter table markets drop constraint if exists markets_id_check;
alter table markets add constraint markets_id_check check (id in ('ca', 'us', 'fr', 'de'));
alter table blog_articles drop constraint if exists blog_articles_language_check;
alter table blog_articles add constraint blog_articles_language_check check (language in ('fr', 'en', 'de'));
