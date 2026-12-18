FROM ruby:4.0.2-bookworm
WORKDIR /opt/v2bio/forum
ENV BUNDLE_FROZEN=true BUNDLE_WITHOUT=development:test BUNDLE_JOBS=2 BUNDLE_RETRY=3
# 数据库需要全文检索与数学函数，两者都在此镜像构建时验证。
ENV BUNDLE_BUILD__SQLITE3="--with-sqlite-cflags='-DSQLITE_ENABLE_FTS5 -DSQLITE_ENABLE_MATH_FUNCTIONS'"
RUN apt-get update -qq && apt-get install -y --no-install-recommends libvips42 && rm -rf /var/lib/apt/lists/*
COPY .ruby-version Gemfile Gemfile.lock ./
RUN gem install --no-document bundler -v 4.0.8 && bundle install && \
    bundle exec ruby -rsqlite3 -e 'db = SQLite3::Database.new(":memory:"); db.execute("CREATE VIRTUAL TABLE entries USING fts5(title)"); abort unless db.get_first_value("SELECT sqrt(9)") == 3'
COPY forum-entrypoint.sh /usr/local/bin/v2bio-forum
ENTRYPOINT ["sh","/usr/local/bin/v2bio-forum"]
ARG V2BIO_RUNTIME_INPUT
LABEL org.v2bio.runtime-input=$V2BIO_RUNTIME_INPUT
