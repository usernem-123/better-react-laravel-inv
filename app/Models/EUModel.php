<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User as Authenticatable;

class EUModel extends Authenticatable
{
    protected $table = 'enduser';
    protected $fillable = ['name', 'email', 'password','role'];
    protected $hidden = ['password'];
}