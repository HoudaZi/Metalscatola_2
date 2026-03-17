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
        Schema::create('appro_historiques', function (Blueprint $table) {
            $table->id();
            $table->string('ref');
            $table->string('description')->nullable();
            $table->string('format', 10);
            $table->string('client')->nullable();
            $table->integer('stock_pf')->default(0);
            $table->integer('stock_fb')->default(0);
            $table->integer('arrivage')->default(0);
            $table->integer('cde_italie')->default(0);
            $table->string('action', 50); // INSERT / UPDATE / DELETE
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('appro_historiques');
    }
};
