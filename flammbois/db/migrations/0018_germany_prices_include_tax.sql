-- Flammbois: German prices are shown VAT included (7 % firewood, 19 % accessories).
update markets set prices_include_tax = true where id = 'de';
