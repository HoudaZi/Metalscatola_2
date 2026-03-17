<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('appro', function (Blueprint $table) {
            $table->id();
            $table->string('ref', 50)->unique();
            $table->string('description', 255)->nullable();
            $table->string('format', 50);
            $table->string('client', 100)->nullable();
            $table->integer('stock_pf')->default(0);
            $table->integer('stock_fb')->default(0);
            $table->integer('stock')->default(0);
            $table->integer('arrivage')->default(0);
            $table->integer('cde_italie')->default(0);
            $table->integer('couverture')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('appro');
    }
};
