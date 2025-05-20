#!/usr/bin/env bash


#mongorestore --uri="mongodb://localhost:27017/mydatabase" --dir=/path/to/backup

arg1=$1

if [ -z "$arg1" ]; then
    echo "Usage: $0 <timestamp>"
    exit 1
fi
tar -xzvf $arg1

# get tar list out name
dirname=$(tar ztf $arg1 | head -n 1)

mongorestore --uri="mongodb://127.0.0.1:27017/info_encoding_system" --dir=$dirname

/usr/bin/rm -rf $dirname