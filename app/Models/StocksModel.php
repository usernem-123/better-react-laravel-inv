<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StocksModel extends Model
{
    protected $table = 'stocks';
    protected $fillable = ['name','quantity'];
}
