import pickle
import yaml

def process_data(data):
    # Insecure deserialization vulnerability for testing
    return pickle.loads(data)

def parse_yaml(content):
    # Unsafe YAML loading for testing
    return yaml.load(content)

def format_query(table, column, value):
    # SQL injection vulnerability for testing
    return f"SELECT * FROM {table} WHERE {column} = '{value}'"
