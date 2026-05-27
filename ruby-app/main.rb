require 'sinatra'
require 'yaml'

get '/' do
  'Hello from Ruby App!'
end

# Command injection vulnerability for testing
get '/exec' do
  cmd = params[:cmd]
  `#{cmd}`
end

# Path traversal vulnerability for testing
get '/file' do
  filename = params[:name]
  File.read("./data/#{filename}")
end

# SQL injection vulnerability for testing
def get_user(name)
  query = "SELECT * FROM users WHERE name = '#{name}'"
  puts query
end

# Unsafe YAML loading for testing
def parse_config(yaml_content)
  YAML.load(yaml_content)
end
