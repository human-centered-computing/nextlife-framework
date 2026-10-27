import os


SECRET_KEY = os.environ["SUPERSET_SECRET_KEY"]
SQLALCHEMY_DATABASE_URI = os.environ["SQLALCHEMY_DATABASE_URI"]

redis_host = os.getenv("REDIS_HOST", "nextview-redis")
redis_port = os.getenv("REDIS_PORT", "6379")
redis_url = f"redis://{redis_host}:{redis_port}"

CACHE_CONFIG = {
    "CACHE_TYPE": "RedisCache",
    "CACHE_DEFAULT_TIMEOUT": 300,
    "CACHE_KEY_PREFIX": "nextview_",
    "CACHE_REDIS_URL": f"{redis_url}/1",
}

DATA_CACHE_CONFIG = {
    **CACHE_CONFIG,
    "CACHE_KEY_PREFIX": "nextview_data_",
    "CACHE_REDIS_URL": f"{redis_url}/2",
}

RATELIMIT_STORAGE_URI = f"{redis_url}/3"
